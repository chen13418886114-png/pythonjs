"""Python client for TLScontact's passwordless registration Server Actions."""
from __future__ import annotations
import argparse, html, json, re
from dataclasses import dataclass
from typing import Any, Iterable
from urllib.parse import quote, urljoin
import requests

BASE_URL="https://app.visas-nl.tlscontact.com"
DEFAULT_ISSUER="cnSZX2nl"
ACTION_NAMES=("sendRegistrationOtp","otpRegistration")
HEX_ACTION_RE=re.compile(r'"([0-9a-f]{40,64})"')
SCRIPT_SRC_RE=re.compile(r'<script[^>]+src=["\']([^"\']+)["\']',re.I)
RSC_LINE_RE=re.compile(r"^\d+:(.*)$")

def idle_state()->dict[str,Any]:
    return {"status":"IDLE","body":{"errors":{"formErrors":[],"fieldErrors":{}}}}

def router_state_header()->str:
    state=["",{"children":["(auth)",{"children":["registration",{"children":["__PAGE__",{},None,None,0]},None,None,0]},None,None,0]},None,None,16]
    return quote(json.dumps(state,separators=(",",":")),safe="")

def parse_rsc_payload(text:str)->list[Any]:
    values=[]
    for line in text.splitlines():
        match=RSC_LINE_RE.match(line.strip())
        if match:
            try: values.append(json.loads(match.group(1)))
            except json.JSONDecodeError: pass
    return values

def find_status_payload(values:Iterable[Any])->dict[str,Any]:
    def walk(value:Any):
        if isinstance(value,dict):
            if isinstance(value.get("status"),str): return value
            for child in value.values():
                found=walk(child)
                if found is not None:return found
        if isinstance(value,list):
            for child in value:
                found=walk(child)
                if found is not None:return found
        return None
    for value in values:
        found=walk(value)
        if found is not None:return found
    return {}

def discover_action_ids_from_scripts(scripts:Iterable[str])->dict[str,str]:
    found={}
    for source in scripts:
        for name in ACTION_NAMES:
            index=source.find(f'"{name}"')
            if index>=0:
                ids=HEX_ACTION_RE.findall(source[max(0,index-1200):index])
                if ids:found[name]=ids[-1]
    return found

@dataclass
class ActionResult:
    http_status:int
    action_name:str
    payload:dict[str,Any]
    authenticated:bool
    session_cookie_names:list[str]
    raw_response:str
    def as_dict(self,include_raw:bool=False)->dict[str,Any]:
        out={"http_status":self.http_status,"action":self.action_name,"payload":self.payload,"authenticated":self.authenticated,"session_cookie_names":self.session_cookie_names}
        if include_raw:out["raw_response"]=self.raw_response
        return out

class TLSContactRegistrationClient:
    def __init__(self,issuer:str=DEFAULT_ISSUER,*,base_url:str=BASE_URL,timeout:float=30.0)->None:
        self.issuer=issuer;self.base_url=base_url.rstrip("/");self.timeout=timeout
        self.registration_url=f"{self.base_url}/registration?issuer={quote(issuer)}"
        self.session=requests.Session()
        self.session.headers.update({"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36","Accept-Language":"en-US,en;q=0.9"})
        self.action_ids={};self.verify_state=idle_state()

    def bootstrap(self)->dict[str,str]:
        page=self.session.get(self.registration_url,timeout=self.timeout);page.raise_for_status()
        scripts=[urljoin(self.registration_url,html.unescape(src)) for src in SCRIPT_SRC_RE.findall(page.text)]
        for script_url in dict.fromkeys(scripts):
            response=self.session.get(script_url,timeout=self.timeout)
            if response.ok:self.action_ids.update(discover_action_ids_from_scripts([response.text]))
            if all(name in self.action_ids for name in ACTION_NAMES):break
        missing=[name for name in ACTION_NAMES if name not in self.action_ids]
        if missing:raise RuntimeError(f"Server Action discovery failed: {', '.join(missing)}")
        return dict(self.action_ids)

    def _post(self,name:str,fields:list[tuple[str,tuple[None,str]]])->ActionResult:
        if name not in self.action_ids:self.bootstrap()
        headers={"Accept":"text/x-component","Next-Action":self.action_ids[name],"Next-Router-State-Tree":router_state_header(),"Origin":self.base_url,"Referer":self.registration_url}
        response=self.session.post(self.registration_url,headers=headers,files=fields,timeout=self.timeout,allow_redirects=False)
        payload=find_status_payload(parse_rsc_payload(response.text))
        cookie_names=sorted(self.session.cookies.get_dict())
        return ActionResult(response.status_code,name,payload,"_auth_session" in cookie_names,cookie_names,response.text)

    def send_code(self,email_address:str,*,legal_consent:bool=True,captcha_token:str="")->ActionResult:
        if not legal_consent:raise ValueError("legal_consent must be true")
        args=json.dumps([self.issuer,idle_state(),"$K1"],separators=(",",":"))
        fields=[("_1_email",(None,email_address)),("_1_legalConsent",(None,"on")),("_1_captchaToken",(None,captcha_token)),("0",(None,args))]
        return self._post("sendRegistrationOtp",fields)

    def verify_code(self,email_address:str,code:str,*,captcha_token:str="")->ActionResult:
        code=code.strip()
        if len(code)!=6:raise ValueError("code must contain exactly 6 characters")
        args=json.dumps([self.issuer,None,email_address,self.verify_state,"$K1"],separators=(",",":"))
        fields=[("_1_code",(None,code)),("_1_captchaToken",(None,captcha_token)),("0",(None,args))]
        result=self._post("otpRegistration",fields)
        if result.payload:self.verify_state=result.payload
        return result

def self_test()->dict[str,Any]:
    source='createServerReference("7fe5a62fc551ecfeabb9a1f7769e50b52a53d0f454",x,"otpRegistration");createServerReference("7f9d72cdd0b6c85719dc4f0ae6a8ad86898dec3b1f",x,"sendRegistrationOtp");'
    actions=discover_action_ids_from_scripts([source])
    assert actions=={"sendRegistrationOtp":"7f9d72cdd0b6c85719dc4f0ae6a8ad86898dec3b1f","otpRegistration":"7fe5a62fc551ecfeabb9a1f7769e50b52a53d0f454"}
    parsed=parse_rsc_payload('0:{"a":"$@1"}\n1:{"status":"OK","body":{"result":"emailSent"}}')
    assert find_status_payload(parsed)["status"]=="OK"
    expected=quote('["",{"children":["(auth)",{"children":["registration",{"children":["__PAGE__",{},null,null,0]},null,null,0]},null,null,0]},null,null,16]',safe="")
    assert router_state_header()==expected
    return {"ok":True,"actions":actions,"router_state_match":True}

def main()->None:
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument("command",choices=("self-test","discover"));parser.add_argument("--issuer",default=DEFAULT_ISSUER);args=parser.parse_args()
    if args.command=="self-test":print(json.dumps(self_test(),indent=2));return
    print(json.dumps(TLSContactRegistrationClient(args.issuer).bootstrap(),indent=2))

if __name__=="__main__":main()

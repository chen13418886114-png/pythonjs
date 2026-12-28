"""Local JSON API wrapping the TLScontact registration client."""
from __future__ import annotations
import argparse,json,re,threading,time,uuid
from dataclasses import dataclass
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from typing import Any
from urllib.parse import urlparse
from pure_tlscontact_registration import DEFAULT_ISSUER,TLSContactRegistrationClient

EMAIL_RE=re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
FLOW_TTL_SECONDS=900

@dataclass
class Flow:
    client:TLSContactRegistrationClient
    email:str
    created_at:float

class FlowStore:
    def __init__(self):self.lock=threading.Lock();self.items={}
    def _purge(self):
        cutoff=time.time()-FLOW_TTL_SECONDS
        for key in [k for k,v in self.items.items() if v.created_at<cutoff]:self.items.pop(key,None)
    def create(self,flow):
        with self.lock:self._purge();key=uuid.uuid4().hex;self.items[key]=flow;return key
    def get(self,key):
        with self.lock:self._purge();return self.items.get(key)
    def count(self):
        with self.lock:self._purge();return len(self.items)

STORE=FlowStore()

class Handler(BaseHTTPRequestHandler):
    server_version="TLSContactRegistrationAPI/1.0"
    def body(self)->dict[str,Any]:
        length=int(self.headers.get("Content-Length","0"))
        if length<=0 or length>65536:raise ValueError("invalid JSON body length")
        value=json.loads(self.rfile.read(length))
        if not isinstance(value,dict):raise ValueError("JSON body must be an object")
        return value
    def send_json(self,status:int,payload:dict[str,Any]):
        data=json.dumps(payload,ensure_ascii=False).encode()
        self.send_response(status);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Content-Length",str(len(data)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(data)
    def do_GET(self):
        if urlparse(self.path).path=="/health":self.send_json(200,{"ok":True,"active_flows":STORE.count()})
        else:self.send_json(404,{"error":"not_found"})
    def do_POST(self):
        try:
            path=urlparse(self.path).path;data=self.body()
            if path=="/v1/registration/send-code":return self.send_code(data)
            if path=="/v1/registration/verify-code":return self.verify_code(data)
            self.send_json(404,{"error":"not_found"})
        except (ValueError,json.JSONDecodeError) as exc:self.send_json(400,{"error":"bad_request","detail":str(exc)})
        except Exception as exc:self.send_json(502,{"error":"upstream_error","detail":str(exc)})
    def send_code(self,data):
        email=str(data.get("email","")).strip()
        if not EMAIL_RE.fullmatch(email):raise ValueError("email is invalid")
        client=TLSContactRegistrationClient(str(data.get("issuer",DEFAULT_ISSUER)))
        result=client.send_code(email,captcha_token=str(data.get("captcha_token","")))
        flow_id=STORE.create(Flow(client,email,time.time()))
        self.send_json(HTTPStatus.OK,{"flow_id":flow_id,"expires_in":FLOW_TTL_SECONDS,**result.as_dict()})
    def verify_code(self,data):
        flow=STORE.get(str(data.get("flow_id","")))
        if flow is None:return self.send_json(404,{"error":"flow_not_found_or_expired"})
        result=flow.client.verify_code(flow.email,str(data.get("code","")),captcha_token=str(data.get("captcha_token","")))
        self.send_json(HTTPStatus.OK,result.as_dict())
    def log_message(self,fmt,*args):print(f"{self.address_string()} - {fmt%args}")

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument("--host",default="127.0.0.1");parser.add_argument("--port",type=int,default=8787);args=parser.parse_args()
    server=ThreadingHTTPServer((args.host,args.port),Handler);print(f"listening on http://{args.host}:{args.port}");server.serve_forever()

if __name__=="__main__":main()

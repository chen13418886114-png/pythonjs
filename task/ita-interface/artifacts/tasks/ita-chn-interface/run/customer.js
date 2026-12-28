
var Mydetail = "/forms/ITACHN/customer/mydetail/";
function loadsession() {

    var Token = 'SxBTFDhQGrUxYtto';
    var chkObj = { token: Token }
    var chkParameter =  JSON.stringify(chkObj);
    $.ajax({
        url: 'generate_token.php',
        type: 'POST',
        data: chkParameter,
        dataType: 'json',
        crossDomain: true,
        //async: false,
        jsonp: false,
        cache: false,
        timeout: 30000,
        headers: {"Content-Type": "text/plain"},
        beforeSend: function (xhr) {

            if (xhr.overrideMimeType) {
                xhr.overrideMimeType("application/json");
            }
        },
        success: function (data) {
            if(data.status == 1)
            {				
                $("#Globalsessionid").val(data.session_id);
                $("#Globalsessiontoken").val(data.session_token);
				GetCaptcha(data.session_id);	
            }
            else if(data.status == 0)
            {
				alert("Invalid Parameter");
            }
}
    });
}


function GetCaptcha(SessionId)
{
    var data1 = "captcha/?session_id=" + SessionId;
	
    $.ajax({
        type: "GET",
        url: data1,
        mimeType: "text/plain; charset=x-user-defined",
        success: function (data) {

           /// console.log(data);
			
            if(data.status == 2)
            {
				//var msg = GetName("alert_invalid_captcha",1);
				//alert(msg);
                alert("Invalid Session");
            }
            else
            {
                $("#divcaptcha").show();
                $('#captchaImg' ).attr('src', 'data:image/png;base64,' + base64encode(data)); 
            }
        },
    });
}

function login()
  {

        var email = $("#email").val().trim();
        if (email === '') {
            $("#email").css('border-color', 'red');
			$("#email").focus();
			return false;        
        }
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            $("#email").css('border-color', 'red');
			$("#email").focus();
			return false;        
        }

		if($("#password").val().trim() === '') {
            $("#password").css('border-color', 'red');
			$("#password").focus();
			return false;        
		}
        if($("#txtCaptcha").val().trim() === '') {
            $("#txtCaptcha").css('border-color', 'red');
			$("#txtCaptcha").focus();
			return false;        
		}

        var defaultxss =ValidateXss($("#email").val().trim(),"email");
        if(!defaultxss)
        {
            alert("Invalid email");
            $("#email").focus();
            return false;
        }
        var defaultxss1 =ValidateXss($("#password").val().trim(),"password");
        if(!defaultxss1)
        {
            alert("Invalid Password values");
            $("#password").focus();
            return false;
        }
        
        EnK();
	
  }


  
    function EnK()
	{
		var encryptedBase64Key1 = 'gVJHPpIzgNqjGjxV'; 
		var pt = document.getElementById("password").value;
		//console.log('pass',pt);		
		var t1 = CryptoJS.AES.encrypt(JSON.stringify(pt), encryptedBase64Key1, {format: CryptoJSAesJson}).toString();
		//console.log('TempForPHPServer',t1);
		var t2 =JSON.parse(t1);
		//console.log('TempForPHPServer',t1,t2);
		//console.log('TempForPHPServer-2',t2.ct,t2.iv,t2.s);		
		document.getElementById("p3").value = t2.ct;
		document.getElementById("password").value = t2.ct;
		document.getElementById("p1").value = t2.s;
		document.getElementById("p2").value = t2.iv;

        $("body").addClass("loading");

		var request = $.ajax({
			url: "customerValidationAjax.php",
			method: "POST",
			data: JSON.stringify({
				email : $("#email").val(),
				password : document.getElementById("password").value, 
				captcha : $("#txtCaptcha").val(), 
				p2 : document.getElementById("p2").value, 
				p1 : document.getElementById("p1").value, 
				p3 : document.getElementById("p3").value, 
				session_id : $("#Globalsessionid").val(),
			}),
			contentType: 'application/json; charset=utf-8'
		});
		request.done(function( result ) {			

			var result = JSON.parse(result);

            console.log('result',result);
            $("body").removeClass("loading");
			switch (result.status) {
                
                case 3:
                    alert("Invalid credentials!");
                    break;
                case 5:
                    loadsession();
                    alert("Invalid captcha!");
                    break;
				// case 7:
				// 	let userConfirmed = confirm("You have already logged in. Are you sure you want to re-login?");
				// 	if (userConfirmed) {
				// 		Relogin();
				// 	}
				// 	break;
				case 1:
					var form = document.getElementById('mainForm');
					document.getElementById('GlobalRequestId').value = result.GlobalRequestId;
					document.getElementById('Globalsessionid').value = result.Globalsessionid;
					document.getElementById('Globalsessiontoken').value = result.Globalsessiontoken;		
                    document.getElementById('CustomerName').value = result.CustomerName;	

					form.action = Mydetail;					
					form.submit();
					break;

				default:
					console.error("Unexpected status:", result.status);
					break;
			}

              
		});	
		

	} 
	function ValidateXss(aInput, errorField) {
        var reg = /<|>/g;
        if (aInput != "" && reg.test(aInput)) {
           // alert("Invalid "+ errorField +"");
            return false;
        } else {
            return true;
        }
    }

    function base64encode(str) 
{
    var CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var out = "", i = 0, len = str.length, c1, c2, c3;
    while (i < len) {
        c1 = str.charCodeAt(i++) & 0xff;
        if (i == len) {
            out += CHARS.charAt(c1 >> 2);
            out += CHARS.charAt((c1 & 0x3) << 4);
            out += "==";
            break;
        }
        c2 = str.charCodeAt(i++);
        if (i == len) {
            out += CHARS.charAt(c1 >> 2);
            out += CHARS.charAt(((c1 & 0x3)<< 4) | ((c2 & 0xF0) >> 4));
            out += CHARS.charAt((c2 & 0xF) << 2);
            out += "=";
            break;
        }
        c3 = str.charCodeAt(i++);
        out += CHARS.charAt(c1 >> 2);
        out += CHARS.charAt(((c1 & 0x3) << 4) | ((c2 & 0xF0) >> 4));
        out += CHARS.charAt(((c2 & 0xF) << 2) | ((c3 & 0xC0) >> 6));
        out += CHARS.charAt(c3 & 0x3F);
    }
    return out;
}
		
$(document).ready(function () {
    loadsession();
});
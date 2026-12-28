var SessionId = 0;
var SessionToken = "";
var OTPCount = 0;
var OTPCountResend = 0;
var isGetResend = 0;
var OTPVal = 0;
var ResendCount = 0;
var timerOn = true;
var OTPGeneratedOn;


$(function () {
	addEventListener();
	GetLanguages(1);
});
document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btnLogin");
  if (btnLogin) {
    btnLogin.addEventListener("click", CustomerLogin);
  }
});



function addEventListener() {
	//const btnLogin = document.getElementById("btnLogin");
	//btnLogin.addEventListener("click", CustomerLogin);

	const btnVerify = document.getElementById("btnVerify");
	if (btnVerify) {
		btnVerify.addEventListener("click", EmailVerify);
    }
	

	const btnOTP = document.getElementById("btnOTP");
	if(btnOTP)
	{
	btnOTP.addEventListener("click", GetOTP);
	}

	const btnValidateOTP = document.getElementById("trigger");
	if(btnValidateOTP)
	{
	btnValidateOTP.addEventListener("click", ValidateOTP);
	}

	const btnResendOTP = document.getElementById("btnResendOTP");
	if(btnResendOTP)
	{
	btnResendOTP.addEventListener("click", ResendOTP);
	}
	
	const chk1 = document.getElementById("chk1");
	if(chk1)
	{
    chk1.addEventListener("change", changeCheckBox);
	}
	
	const chk2 = document.getElementById("chk2");
	if(chk2)
	{
    chk2.addEventListener("change", changeCheckBox);
	}
}
function ToggleOTP() {
	var passwordInput = $("#txtValidateOTP");
	var passwordType = passwordInput.attr("type");

	if (passwordType === "password") {
		passwordInput.attr("type", "text"); // Change type to text
		$("#toggleIcon").removeClass("fa-eye-slash").addClass("fa-eye"); // Change icon                  
	}
	else {
		passwordInput.attr("type", "password"); // Change type to password
		$("#toggleIcon").removeClass("fa-eye").addClass("fa-eye-slash"); // Change icon                 
	}
}
function onChangeLanguage(lId) {
	if (lId > 0) {
		GetLanguages(lId);
	}
}
function LoadLabels() {
	var arrLabel = ["otp_header", "otp_email_id", "captcha", "enter_otp", "privacy_policy1", "privacy_policy2", "privacy_policy3", "consent"];
	var arrLabelBtn = ["otp_verify", "otp_button", "otp_resend", "otp_validate"];
	for (var i = 0; i < arrLabel.length; i++) {
		var name = GetLocalStringName(arrLabel[i]);
		$("#" + arrLabel[i]).html(name);
	}
	var get_OTP = GetLocalStringName("otp_button");
	$("#btnOTP").val(get_OTP);
	var resendOTP = GetLocalStringName("otp_resend");
	$("#btnResendOTP").val(resendOTP);
	var valOTP = GetLocalStringName("otp_validate");
	$("#trigger").val(valOTP);
	var login = GetLocalStringName("btn_login");
	$("#btnLogin").val(login);
}
function EmailVerify() {
	var email = $("#txtEmail").val().trim();
	if (email == "") {
		$("#txtEmail").css('border-color', 'red');
		$("#txtEmail").focus();
		return false;
	}
	else if (email != "") {
		var regex = /^([\w+-]+\.)*[\w+-]+@([\w+-]+\.)*[\w+-]+\.[a-zA-Z]{2,4}$/;
		var isValid = regex.test(email);
		if (!isValid) {
			$("#txtEmail").css('border-color', 'red');
			$("#txtEmail").focus();
			return false;
		}
	}
	$("#txtEmail").css('border-color', '#ccc');
	EmailVerification(email);
}
function onChangeCheck() {
	if ($('#Chk1').is(':checked')) {
		$("#divbtnOTP").show();
	}
	else {
		$("#divbtnOTP").hide();
	}
}
function onChangeLanguage(lId) {
	if (lId > 0) {
		GetSelectedLanguage(lId);
	}
}
/*function LoadLanguage()
{
	var list = "";
	$("#ddlLanguage").empty();
	$.each(objLanguage, function(idx, item){	
	   list += "<option value="+ item.language_id +">"+ item.language_name + " - " + item.language_local_name +"</option>";
	});
	$("#ddlLanguage").append(list);
}*/

function GetOTP() {
	//$("#divbtnOTP").hide();
	//$("#divValidateOTP").show();
	isGetResend = 1;
	var email = $("#txtEmail").val().trim();
	if (email == "") {
		$("#txtEmail").css('border-color', 'red');
		$("#txtEmail").focus();
		return false;
	}
	else if (email != "") {
		var regex = /^([\w+-]+\.)*[\w+-]+@([\w+-]+\.)*[\w+-]+\.[a-zA-Z]{2,4}$/;
		var isValid = regex.test(email);
		if (!isValid) {
			$("#txtEmail").css('border-color', 'red');
			$("#txtEmail").focus();
			return false;
		}
	}
	$("#txtEmail").css('border-color', '#ccc');
	var captcha = $("#txtCaptcha").val().trim();

	if (captcha == "") {
		$("#txtCaptcha").css('border-color', 'red');
		$("#txtCaptcha").focus();
		return false;
	}
	else if (!ValidateXSS(captcha, "Captcha")) {
		$('#txtCaptcha').css('border-color', 'red');
		$("#txtCaptcha").focus();
		return false;
	}
	$("#txtCaptcha").css('border-color', '#ccc');
	timerOn = true;
	var lId = 1;//$("#ddlLanguage").val();
	SubmitOTP(email, captcha, lId);
}

function ValidateOTP() {
	var em = $("#txtEmail").val().trim();
	$("#inputEmail").val(em);
	$("#URL").val(ValidateOTPURL);
	var checkValue = $("#isSubmit").val();
	if (checkValue == 0) {
		if (isGetResend == 1) {
			if (OTPCount < 2) {
				$("#divValidateOTP").show();
				$("#divbtnResendOTP").hide();
				CheckOTP();
			}
			else {
				$("#divValidateOTP").hide();
				$("#divbtnResendOTP").show();
			}
			OTPCount = OTPCount + 1;
		}
		else if (isGetResend == 2) {
			if (ResendCount < 3) {
				if (OTPCountResend < 2) {
					$("#divValidateOTP").show();
					$("#divbtnResendOTP").hide();
					CheckOTP();
				}
				else {
					$("#divValidateOTP").hide();
					$("#divbtnResendOTP").show();
					$("#btnResendOTP").show();

				}
				OTPCountResend = OTPCountResend + 1;
			}
			else {
				alert("Something went wrong. Please try again after sometime.");
				location.reload();
			}
		}
	}
}
function startTimerOTP1(r) {
	var now = new Date();
	var mn = now.getMinutes();
	var sc = now.getSeconds();
	if (mn < 10) mn = "0" + mn;
	if (sc < 10) sc = "0" + sc;
	console.log(mn, "-", sc);
	document.getElementById('timer').innerHTML = 'Time left :' + mn + ':' + sc;
	setInterval(startTimerOTP, 1000);
}
function startTimerOTP(remaining) {
	console.log(OTPGeneratedOn);
	var m = Math.floor(remaining / 60);
	var s = remaining % 60;

	m = m < 10 ? '0' + m : m;
	s = s < 10 ? '0' + s : s;

	console.log(m, "-", s);

	document.getElementById('timer').innerHTML = 'Time left :' + m + ':' + s;
	remaining -= 1;
	if (remaining >= -1 && timerOn) {
		OtpTimer = setTimeout(function () {
			startTimerOTP(remaining);
		}, 1000);
		return;
	}

	if (!timerOn) {
		// Do validate stuff here
		return;
	}
	if (timerOn) {
		timerOn = false;
		alert("One Time Password Expired");
		CreateResendOTP();
		//ResendOTP();
	}
	//  console.log(timerOn); 
	// Do timeout stuff here
	document.getElementById('timer').innerHTML = "00:00 .time out please refresh the page";
}
function CreateResendOTP() {
	isGetResend = 2;
	OTPCountResend = 0;
	$("#text_otp").val('');
	$("#divbtnValidateOTP").hide();
	$("#divbtnResendOTP").show();
	$("#btnResendOTP").show();
}
function changeCheckBox() {
	$("#divVOTP").hide();
	if ($('#chk1').is(':checked') && $('#chk2').is(':checked')) {
		$("#divVOTP").show();
	}
}
function ShowLoading() {
	var loader = $('#loader');
	loader.show();

}
function HideLoading() {
	var loader = $('#loader');
	loader.hide();
}
function ValidateXSS(aInput, errorField) {
	var reg = /[<|>()'"\*;:={}]/g;
	var DefaultMsg = "Invalid ";
	if (aInput != "" && reg.test(aInput)) {
		alert(DefaultMsg + errorField + ".");
		return false;
	}
	else {
		return true;
	}
}
function CustomerLogin() {
	window.location.href = 'https://ita.mioot.com/forms/ITACHN/customer/';
}
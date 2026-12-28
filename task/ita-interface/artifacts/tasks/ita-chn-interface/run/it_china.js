var Session_Id;
var Session_Token;
var EmailId;
var Priority;
var VACList;
var objSlotDt;
var MAX_SIZE_MB = 10;
var MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
//var CurrentId = 1;
var isLoadTime = 0;
var isLoadDateTime = 0;
var RelationMap = new Map();
var arrRelation = ["Main Applicant", "Spouse / In-law", "Child1", "Child2", "Child3"];
var arrSlotTime = [];
var arrSlotTimeAMPM = [];
var selSlotDt;

$(function () {
	addEventListener();
	$('<style>.highlighted-date{background-color:#00CC66 !important;color:white;}.disabled-date{background-color:#E6E6E6 !important;color:#999;cursor:not-allowed;}</style>').appendTo('head');


	Session_Id = sessionId;
	Session_Token = sessionToken;
	EmailId = emailId;
	objLanStr = lanStrings;
	VACList = vacList;
	LoadRegion();
	LoadLabels();
	LoadCity(vacList);
	CheckSlot(0);


	RelationMap.set(1, "Main Applicant");
	RelationMap.set(2, "Spouse / In-law");
	RelationMap.set(3, "Child1");
	RelationMap.set(4, "Child2");
	RelationMap.set(5, "Child3");
	
	
});
document.addEventListener("DOMContentLoaded", function () {
	// Yes button
	document.getElementById("btnYesCon").addEventListener("click", function () {
		ContinueConfirmAction(1);
	});

	// No button
	document.getElementById("btnNoCon").addEventListener("click", function () {
		ContinueConfirmAction(2);
	});
});

document.addEventListener("DOMContentLoaded", function () {
	// Yes button
	document.getElementById("btnYes").addEventListener("click", function () {
		SubmitConfirmAction(1);
	});

	// No button
	document.getElementById("btnNo").addEventListener("click", function () {
		SubmitConfirmAction(2);
	});
});
document.addEventListener("DOMContentLoaded", function () {
	// Yes button
	document.getElementById("btnYesTm").addEventListener("click", function () {
		SubmitConfirmActionSlotTime(1);
	});

	// No button
	document.getElementById("btnNoTm").addEventListener("click", function () {
		SubmitConfirmActionSlotTime(2);
	});
});
document.addEventListener("DOMContentLoaded", () => {
  const btnSubmit = document.getElementById("trigger");
  if (btnSubmit) {
    btnSubmit.addEventListener("click", SubmitValues);
  }
});


function addEventListener() {
	
	const btnStart = document.getElementById("btnStart");
	  if (btnStart) {
		btnStart.addEventListener("click", resetValues);
	  }

	const ddlCity = document.getElementById("ddlCity");
	if(ddlCity)
	{
	ddlCity.addEventListener("change", function (event) {
		onChangeCity(event.target.value);
	});
	}

	const chk1 = document.getElementById("Chk1");
	if(chk1)
	{
	chk1.addEventListener("change", onChangeCheck);
	}
}
function resetValues() {
	$("#divRC").hide();
	$("#ddlAppNo").val("0");
	$("#ddlCity").val("0");
	$("#divApplicants").empty();
	/*$("#txtAppDt").val("");
	$("#txtDeptDt").val("");
	
	$("#txtAppDt").attr('disabled', false);
	$("#txtDeptDt").attr('disabled', false);*/
	$("#divSubmitBtn").hide();
	$("#ddlAppNo").attr('disabled', false);
}
function SubmitConfirmAction(id) {
	$("#myModalConfirm").modal('hide');
	if (id == 1) {
		CheckSlot(1);
	}
}
function ChangeCase(i, flag) {
	console.log("i-",i);
	if (flag == 1) {
		$("#txtFirstName" + i).val($("#txtFirstName" + i).val().toUpperCase());
	}
	else if (flag == 2) {
		$("#txtLastName" + i).val($("#txtLastName" + i).val().toUpperCase());
	}
	else if (flag == 4) {
		$("#txtPassport" + i).val($("#txtPassport" + i).val().toUpperCase());
	}

}

function LoadLabels() {
	var arrLabel = ["form_hdr", "no_of_applicant", "region", "city", "spanPrivacy"];
	for (var i = 0; i < arrLabel.length; i++) {
		var name = GetLocalStringName(arrLabel[i]);
		$("#" + arrLabel[i]).html(name);
	}
}
function LoadRegion() {
	var list = "";
	$("#ddlRegion").empty();
	list += "<option value='1'>China</option>";
	$("#ddlRegion").append(list);
}
function onChangeCity(vId) {
	//$("#divAppDepDt").hide();
	if (vId == 0) {
		$("#btn_continue").hide();
		$("#divApplicants").empty();
	}
	else {
		$("#btn_continue").show();

		var temp = VACList.filter(v => v.vac_id == vId);

		if (temp.length > 0) {
			var nt = temp[0].nextTime;
			if (nt == null) {
				alert("There are no Slots available for the selected location. Please choose an alternate location and proceed. ");
				$("#btn_continue").hide();
				$("#divApplicants").empty();
			}
			else {
				/*$("#divAppDepDt").show();
				
				getSlotDate(vId, no);*/
				var no = $("#ddlAppNo").val();
				BuildApplicantDetails(no);
			}
		}
	}
}
function optPreviousVisa() {
	var list = "";
	list += "<option value='-1'>---Select---</option>";
	for (var i = 0; i < pVisaCList.length; i++) {
		list += "<option value='" + pVisaCList[i].id + "'>" + pVisaCList[i].name + "</option>";
	}
	return list;
}
function optCategory() {
	var list = "";
	list += "<option value='0'>---Select---</option>";
	for (var i = 0; i < visaCategory.length; i++) {
		list += "<option value='" + visaCategory[i].id + "'>" + visaCategory[i].name + "</option>";
	}
	return list;
}
function LoadCity(obj) {
	var flag = 0, cnt = 0;
	for (var j = 0; j < obj.length; j++) {
		var nt = obj[j].nextTime;
		if (nt == null) {
			cnt++;
		}
	}

	if (cnt == obj.length) {
		flag = 1;
	}


	if (flag == 0) {
		var list = "";
		$("#ddlCity").empty();
		var optSel = GetLocalStringName("select");
		list += "<option value='0'>" + optSel + "</option>";
		$.each(obj, function (idx, item) {
			var name = "";
			/*var nt = item.nextTime;
			if(nt == null)
			{
				nt = "";
			}
			if(nt == "")
			{
				name = item.vac_name + " - Slot Not Available";
			}
			else
			{
				name = item.vac_name + " - Slot available  from : " + item.nextTime;
			}*/
			name = item.vac_name
			list += "<option value='" + item.vac_id + "'>" + name + "</option>";
		});
		$("#ddlCity").append(list);
	}
	else {
		alert("The window for sending applications to verify documents towards appointments for Italy in China is closed. Please try again later.");
		//return false;
		window.location.href = "https://ita.mioot.com/forms/ITACHN/";
	}
}

function onChangeApplicants(no) {
	$("#divRC").hide();
	if (no > 0) {
		$("#divRC").show();
		//BuildApplicantDetails(no);
		$("#ddlAppNo").attr('disabled', true);
	}
}
function BuildApplicantDetails(no) {
	var note = GetLocalStringName("note1");
	var fn = GetLocalStringName("first_name");
	var ln = GetLocalStringName("last_name");
	var dob = GetLocalStringName("dob");
	var issueDt = GetLocalStringName("issue_date");
	var wpn = GetLocalStringName("work_permit_no");
	var pass = GetLocalStringName("passport_no");
	var email = GetLocalStringName("email_id");
	var mobile = GetLocalStringName("mobile_no");
	var upNulla = GetLocalStringName("upload_wpn");
	var upPass = GetLocalStringName("upload_pass");

	var btnNext = GetLocalStringName("btn_next");
	var btnEdit = GetLocalStringName("btn_edit");
	var btnBack = GetLocalStringName("btn_back");
	var btnCon = GetLocalStringName("btn_continue");
	var btnSubmit = GetLocalStringName("btn_submit");

	var vasDis = GetLocalStringName("vas_disclaimer");
	var vasNote = GetLocalStringName("vas_note");
	var vasNote1 = GetLocalStringName("vas_note1");

	var visaCat = GetLocalStringName("visa_category");
	var preVisa = GetLocalStringName("pre_visa");
	var preIssDt = GetLocalStringName("pre_issue_dt");
	var upPreVisa = GetLocalStringName("upload_pre_visa");
	var legalRep = GetLocalStringName("legal_rep");
	var optSel = GetLocalStringName("select");
	var yes = GetLocalStringName("yes");
	var noStr = GetLocalStringName("no");
	var busLic = GetLocalStringName("business_licence");
	var isTaxApp = GetLocalStringName("is_tax");
	var totalTax = GetLocalStringName("total_tax");
	var upRC = GetLocalStringName("upload_residence_card");
	var upTax = GetLocalStringName("upload_tax");
	var nationality = GetLocalStringName("nationality");
	var upGC = GetLocalStringName("up_chi_card");
	var depDt = GetLocalStringName("dept_dt");
	//var preAppDt = GetLocalStringName("pre_app_dt"); 
	//var preAppTm = GetLocalStringName("pre_app_tm"); 
	var chinese = GetLocalStringName("chinese");
	var others = GetLocalStringName("others");

	var ped = GetLocalStringName("ped");

	var list = "";
	$("#divApplicants").empty();

	for (var i = 1; i <= no; i++) {
		//var appDt = $("#txtAppDt").val();		
		//var deptDt = $("#txtDepDt").val();
		//var preTm = arrSlotTimeAMPM[(i-1)];
		var opt = getOptions(i);
		var optCat = optCategory();
		var optPreVisa = optPreviousVisa();
		list += '<div class="accordion-item">';  //21
		list += '<div id="divShow' + i + '" style="display:none;">'; //20 
		list += ' <h2 class="accordion-header">';

		if (i == 1) {
			list += '<button id="btnApplicant' + i + '" class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#Applicant' + i + '" aria-expanded="true" aria-controls="Applicant' + i + '">Applicant' + i + '</button></h2>';
		}
		else {
			list += '<button id="btnApplicant' + i + '" class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#Applicant' + i + '" aria-expanded="false" aria-controls="Applicant' + i + '">Applicant' + i + '</button></h2>';
		}



		list += '<div id="Applicant' + i + '" class="accordion-collapse collapse" data-bs-parent="#accordionExample">'; //24
		list += '<div class="accordion-body">'; //25

		list += '<div class="form-group row">';
		list += '<div class="col-sm-12">';
		list += '<div class="alert_required">' + note + '</div>';
		list += '</div></div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">Relationship<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlRelation' + i + '" onChange="onChangeRelation(this.value,' + i + ')">';

		list += opt;

		list += '</select>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + fn + '<span class="star_required">*</span></label>';
		list += '<input type="text" class="form-control" id="txtFirstName' + i + '" value="" placeholder="First Name" required >';
		list += '</div>';

		list += '</div>';


		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + ln + '<span class="star_required">*</span></label>';
		list += '<input type="text" class="form-control" id="txtLastName' + i + '" value="" placeholder="Last Name" required >';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + email + '<span class="star_required">*</span></label>';
		list += '<input type="text" class="form-control" id="txtEmail' + i + '" value="' + EmailId + '" placeholder="Email Id" disabled>';
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + dob + '<span class="star_required">*</span></label>';
		list += '<div class="input-group date">';
		list += '<input type="text" class="form-control" id="txtDOB' + i + '" placeholder="Date of Birth" readonly/>';
		list += '<span class="input-group-append">';
		list += '<span class="input-group-text bg-light d-block">';
		list += '<img id="imgDOB' + i + '" src="../img/calendar.svg" class="common_svg_icon">';
		list += '</span></span></div>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + mobile + '<span class="star_required">*</span></label>';
		list += '<div class="input-group mb-3">';
		list += '<span class="input-group-text">+86</span>';
		list += '<input type="text" class="form-control" id="txtMobile' + i + '" placeholder="Mobile Number">';
		list += '</div>';
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + visaCat + '<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlCategory' + i + '">';
		list += optCat;
		list += '</select>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + preVisa + '<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlPreVisa' + i + '" >';
		list += optPreVisa;
		list += '</select>';
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6" id="divPreDt' + i + '" style="display:none;">';
		list += '<label class="form-label">' + preIssDt + '<span class="star_required">*</span></label>';
		list += '<div class="input-group date">';
		list += '<input type="text" class="form-control" id="txtPreIssue' + i + '" placeholder="Previous Issue Date" readonly/>';
		list += '<span class="input-group-append">';
		list += '<span class="input-group-text bg-light d-block">';
		list += '<img id="imgPID' + i + '" src="../img/calendar.svg" class="common_svg_icon">';
		list += '</span></span></div>';
		list += '</div>';

		list += '<div class="col-sm-6 col-md-6 col-lg-6" id="divPreVisa' + i + '" style="display:none;">';
		list += '<label class="form-label">' + upPreVisa + '<span class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_preVisa_' + i + '"  >';
		list += "<input type='hidden' id='upPreVisaFileNames" + i + "' value=''></span>";
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + legalRep + '<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlLegal' + i + '">';
		list += '<option value="0">' + optSel + '</option>';
		list += '<option value="1">' + yes + '</option>';
		list += '<option value="2">' + noStr + '</option>';
		list += '</select>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6" id="divLegal' + i + '" style="display:none;">';
		list += '<label class="form-label">' + busLic + '<span class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_lic_' + i + '" >';
		list += "<input type='hidden' id='upLicenceFileNames" + i + "' value=''></span>";
		list += '</div>';
		list += '</div>';




		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + isTaxApp + '<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlIsTax' + i + '" >';
		list += '<option value="0">' + optSel + '</option>';
		list += '<option value="1">' + yes + '</option>';
		list += '<option value="2">' + noStr + '</option>';
		list += '</select>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + totalTax + '<span class="star_required">*</span></label>';
		list += '<input type="text" class="form-control" id="txtTax' + i + '" value="">';

		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6" id="divRC' + i + '" style="display:none;">';
		list += '<label class="form-label">' + upRC + '<span class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_rc_' + i + '"  >';
		list += "<input type='hidden' id='upRCFileNames" + i + "' value=''></span>";
		list += '</div>';
		list += '</div>';


		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + upTax + '<span id="spanTax' + i + '"  style="display:none;" class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_tax_' + i + '"  >';
		list += "<input type='hidden' id='upTaxFileNames" + i + "' value=''></span>";
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + nationality + '<span class="star_required">*</span></label>';
		list += '<select class="form-select form-control" id="ddlNationality' + i + '" >';
		list += '<option value="0">' + optSel + '</option>';
		list += '<option value="1">' + chinese + '</option>';
		list += '<option value="2">' + others + '</option>';
		list += '</select>';
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6" id="divGC' + i + '" style="display:none;">';
		list += '<label class="form-label">' + upGC + '<span class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_gc_' + i + '"  >';
		list += "<input type='hidden' id='upGCFileNames" + i + "' value=''></span>";
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + pass + ' <span class="star_required">* </span></label>';
		list += '<input type="text" class="form-control" id="txtPassport' + i + '" value="" placeholder="Passport Number" >';
		list += '</div>';
		list += '</div>';

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + upPass + '<span class="star_required">* (Only PDf and JPG allowed)</span></label>';
		list += '<input type="file" class="form-control" id="file_pass_' + i + '"  >';
		list += "<input type='hidden' id='upRtnPassFileNames" + i + "' value=''></span>";
		list += '</div>';

		if (i == 1) {
			list += '<div class="col-sm-6 col-md-6 col-lg-6">';
			list += '<label class="form-label">' + depDt + '<span class="star_required">*</span></label>';
			list += '<div class="input-group date">';
			list += '<input type="text" class="form-control" id="txtDeptDt' + i + '" placeholder="Departure Date" readonly/>';
			list += '<span class="input-group-append">';
			list += '<span class="input-group-text bg-light d-block">';
			list += '<img id="imgDeptDt' + i + '" src="../img/calendar.svg" class="common_svg_icon" >';
			list += '</span></span></div>';
			list += '</div>';
			list += '</div>';
		}

		list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">' + ped + '<span class="star_required">*</span></label>';
		list += '<div class="input-group date">';
		list += '<input type="text" class="form-control" id="txtPED' + i + '" placeholder="Passport Expiry Date" readonly/>';
		list += '<span class="input-group-append">';
		list += '<span class="input-group-text bg-light d-block">';
		list += '<img id="imgPED' + i + '" src="../img/calendar.svg" class="common_svg_icon" >';
		list += '</span></span></div>';
		list += '</div>';
		list += '</div>';

		/*list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">'+ depDt +'<span class="star_required">*</span></label>';
		//list += '<input type="text" class="form-control" id="lblDeptDt'+ i +'" value="'+ deptDt+'" disabled>';
		//list += '<input type="text" class="form-control" id="txtDeptDt'+ i +'">';
		list += '</div>'; 
		list += '</div>';*/

		/*list += '<div class="form-group row pt-3">';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">'+ preAppDt +'<span class="star_required">*</span></label>';
		list += '<input type="text" class="form-control" id="lblAppDt'+ i +'" value="'+ appDt+'" disabled>';
		list += '</div>';
		list += '<div class="col-sm-6 col-md-6 col-lg-6">';
		list += '<label class="form-label">'+ preAppTm +'<span class="star_required">*</span></label>';
		list += '<div class="input-group mb-3">';		
		list += '<input type="text" class="form-control" id="lblPreTime'+ i +'" value="'+ preTm +'" disabled>';
		list += '</div>';
		list += '</div>';
		list += '</div>';*/




		var optVAS = getVASOptions(i);

		list += '<div class="form-group">';
		list += '<br/>';
		//list += '<label class="form-label">VAS</label></br>';		
		list += '<div class="form-group" id="divDis_' + i + '">';
		list += '<label class="form-check-label pt-2"><span style="font-weight: bold;">' + vasDis + '</span></label>';
		list += '</div>';
		list += '<br/>';
		list += '<label class="form-label">VAS</label></br>';
		list += optVAS;
		list += '</div>';



		list += '<div class="form-group">';
		list += '<label class="form-check-label pt-2"><span style="color:red;font-weight: bold;">' + vasNote + '</span></label>';
		list += '</div>';

		list += '<div class="form-group">';
		list += '<label class="form-check-label pt-2"><span style="color:red;font-weight: bold;">' + vasNote1 + '</span></label>';
		list += '</div>';

		if (i < no) {
			list += '<div class="tab_footer mt-3">';
			list += '<div class="form-group row">';
			if (i == 1) {
				list += '<div class="col-md-12">';
				list += '<div class="connect-with text-right">';
				list += '<span id="btnApp_' + i + '"><a class="btn btn-primary btn-lg login-btn" >' + btnNext + '</a></span>';
				list += '&nbsp;&nbsp;<span id="btnEdit_' + i + '" style="display:none;"><a class="btn btn-primary btn-lg login-btn" >' + btnEdit + '</a></span>';
				list += '</div></div>';
			}
			else {
				list += '<div class="col-md-12">';
				list += '<div class="connect-with text-right">';
				list += '<span id="btnApp_' + i + '"><a class="btn btn-primary btn-lg login-btn" >' + btnNext + '</a></span>';
				list += '&nbsp;&nbsp;<span id="btnEdit_' + i + '" style="display:none;"><a class="btn btn-primary btn-lg login-btn" >' + btnEdit + '</a></span>';
				list += '&nbsp;&nbsp;<span id="btnBack_' + i + '"><a class="btn btn-primary btn-lg login-btn" >' + btnBack + '</a></span>';
				list += '</div></div>';
			}
			list += '</div></div>';
		}
		else {
			list += '<div class="tab_footer mt-3">';
			list += '<div class="form-group row">';
			if (i == 1) {
				list += '<div class="col-md-12">';
				list += '<div class="connect-with text-right">';
				list += '<span id="btn_continue"><a class="btn btn-primary btn-lg login-btn">' + btnCon + '</a></span>';
				list += '</div></div>';
			}
			else {
				list += '<div class="col-md-12">';
				list += '<div class="connect-with text-right">';
				list += '<span id="btn_continue"><a class="btn btn-primary btn-lg login-btn">' + btnCon + '</a></span>';
				list += '&nbsp;&nbsp;<span id="btnBack_' + i + '"><a class="btn btn-primary btn-lg login-btn" >' + btnBack + '</a></span>';
				list += '</div></div>';
			}
			list += '</div></div>';
		}


		list += '</div>'; //25
		list += '</div>'; //24
		list += '</div>'; //20
		list += '</div>'; //21
	}

	$("#divApplicants").append(list);
	
	var n = 0;
	if (no == 1) {
		n = 1;
	}
	else {
		n = (no - 1);
	}

	const btnContinue = document.querySelector("#btn_continue a");
	if (btnContinue) {
		btnContinue.addEventListener("click", function () {
			ContinueSubmit(n);
		});
	}
	

	var vId = $("#ddlCity").val();
	var temp = VACList.filter(c => c.vac_id == vId);
	console.log(temp);
	var nextDt = "";
	if (temp.length > 0) {
		nextDt = temp[0].nextTime;
	}

	var parts = nextDt.split("/");
	var formatted = parts[2] + "-" + parts[1].padStart(2, "0") + "-" + parts[0].padStart(2, "0");
	$('#txtDeptDt1').datetimepicker({
		format: "Y-m-d",
		timepicker: false,
		minDate: new Date(new Date(formatted).setDate(new Date(formatted).getDate() + 21)),
		maxDate: new Date(new Date().setDate(new Date().getDate() + 181)),
		autoclose: true,
		scrollInput: false
	});

	/*$('#txtDeptDt1').datetimepicker({
		format: "Y-m-d",
		timepicker: false, 
		minDate: new Date(new Date().setDate(new Date().getDate() + 20)),
		maxDate: new Date(new Date().setDate(new Date().getDate() + 180)),
		autoclose: true,
		scrollInput: false				
	});*/
	/*.on("change", function(e) {
			CalculateSlotDate(e.target.id);;
		});*/
		
	for (let f = 1; f <= no; f++) {
		
		const fileInputs = [
			{ prefix: "file_preVisa_", code: 3 },
			{ prefix: "file_lic_", code: 5 },
			{ prefix: "file_rc_", code: 6 },
			{ prefix: "file_tax_", code: 2 },
			{ prefix: "file_gc_", code: 4 },
			{ prefix: "file_pass_", code: 1 }
		];

		
		fileInputs.forEach(({ prefix, code }) => {
			console.log("f=" + f)
			const input = document.getElementById(prefix + f);
			if (input) {
				input.addEventListener("change", function (event) {
					loadFile(event, f, code);
				});
			}
		});
	}
	
	for (let j = 1; j <= no; j++) {
		$('#txtDOB' + j).datetimepicker({
			//format: "d-m-Y",
			format: "Y-m-d",
			timepicker: false,
			maxDate: 0,
			autoclose: true,
			yearStart: 1900,
			yearEnd: new Date().getFullYear(),
			scrollInput: false
		});
		/*.on("change", function(e) {
			CalculateAge(e.target.id);;
		});*/
		$('#txtPreIssue' + j).datetimepicker({
			//format: "d-m-Y",
			format: "Y-m-d",
			timepicker: false,
			maxDate: 0,
			autoclose: true,
			yearStart: 1900,
			yearEnd: new Date().getFullYear(),
			scrollInput: false
		}).on("change", function (e) {
			CalculatePreIssueDate(e.target.id);;
		});

		$('#txtPED' + j).datetimepicker({
			format: "Y-m-d",
			timepicker: false,
			minDate: '+1',   // start from tomorrow
			autoclose: true,
			yearStart: 2026,
			yearEnd: 2037,
			scrollInput: false
		});
		
		const txtFirstName = document.getElementById("txtFirstName" + j);
		if (txtFirstName) {
			txtFirstName.addEventListener("keyup", function (event) {
				ChangeCase(j, 1);
			});
		}
		const txtLastName = document.getElementById("txtLastName" + j);
		if (txtLastName) {
			txtLastName.addEventListener("keyup", function (event) {
				ChangeCase(j, 2);
			});
		}
		const txtPassport = document.getElementById("txtPassport" + j);
		if (txtPassport) {
			txtPassport.addEventListener("keyup", function (event) {
				ChangeCase(j, 4);
			});
		}
		
		const btnApp = document.querySelector("#btnApp_" + j + " a");
		if (btnApp) {
			btnApp.addEventListener("click", function () {
				ShowApplicant(j);
			});
		}


		const btnEdit = document.querySelector("#btnEdit_" + j + " a");
		if (btnEdit) {
			btnEdit.addEventListener("click", function () {
				EditApplicant(j);
			});
		}

		const btnBk = document.querySelector("#btnBack_" + j + " a");
		if (btnBk) {
			btnBk.addEventListener("click", function () {
				PreviousApplicant(j);
			});
		}
		
	
		const ddlPreVisa = document.getElementById("ddlPreVisa" + j);
		if (ddlPreVisa) {
		  ddlPreVisa.addEventListener("change", function (event) {
			onChangePreviousVisa(event.target.value, j);
		  });
		}
		
		const ddlLegal = document.getElementById("ddlLegal" + j);
		if (ddlLegal) {
		  ddlLegal.addEventListener("change", function (event) {
			onChangeLegal(event.target.value, j);
		  });
		}
		
		const ddlIsTax = document.getElementById("ddlIsTax" + j);
		if (ddlIsTax) {
		  ddlIsTax.addEventListener("change", function (event) {
			isTax(event.target.value, j);
		  });
		}
		
		const ddlNationality = document.getElementById("ddlNationality" + j);
		if (ddlNationality) {
		  ddlNationality.addEventListener("change", function (event) {
			onChangeNationality(event.target.value, j);
		  });
		}
		
		const dobIcon = document.getElementById("imgDOB" + j);
		if (dobIcon) {
			dobIcon.addEventListener("click", function () {
				ShowDOB(j);
			});
		}
		
		const pedIcon = document.getElementById("imgPED" + j);
		if (pedIcon) {
			pedIcon.addEventListener("click", function () {
				ShowPED(j);
			});
		}
		
		const pidIcon = document.getElementById("imgPID" + j);
		if (pidIcon) {
			pidIcon.addEventListener("click", function () {
				ShowPreIssueDt(j);
			});
		}
		
		const deptIcon = document.getElementById("imgDeptDt" + j);
		if (deptIcon) {
			deptIcon.addEventListener("click", function () {
				ShowDeptDt(j);
			});
		}
	}
	$("#trigger").val(btnSubmit);
	$("#divShow1").show();
	$("#Applicant1").addClass("accordion-collapse collapse show");
	$("#currentId").val(1);
	//loadDate();
}
function isTax(id, i) {
	if (id == 1) {
		$("#txtTax" + i).val("");
		$("#txtTax" + i).attr('disabled', false);
		$("#divRC" + i).hide();
		$("#spanTax" + i).show();
	}
	else if (id == 2) {
		$("#txtTax" + i).val("NA");
		$("#txtTax" + i).attr('disabled', true);
		$("#divRC" + i).show();
		$("#spanTax" + i).hide();
	}
}
function debounce(func, delay) {
	let timeout;
	return function (...args) {
		clearTimeout(timeout);
		timeout = setTimeout(() => func.apply(this, args), delay);
	};
}

// Debounced version of getSlotsDateTime
const debouncedGetSlotsDateTime = debounce(function (id) {
	getSlotsDateTime(id);
}, 300);
function onChangeCategory(cId) {

}
function getSlotsDateTime(id) {
	var i = id.substring(8);
	var depDt = $("#txtDepDt" + i).val();
	var vId = $("#ddlCity").val();
	$("#ddlPreTime" + i).empty();
	$("#ddlPreTime" + i).append("<option value='0'>---Select---</option>");
	$('#txtAppDt' + i).val("");
	//if(isLoadDateTime == 0)
	//{
	getSlotDate(i, vId, depDt, 0);
	//}
}
function getVASOptions(j) {
	var list = "";
	for (var i = 0; i < productList.length; i++) {
		var name = productList[i].pName;
		var msg = name + " (" + productList[i].currency + " " + productList[i].fee + ")";
		list += '<label class="form-check-label pt-2">';
		if (productList[i].id == 1) {
			list += '<input class="myCheckbox' + j + '" type="checkbox" disabled id="chkVAS' + productList[i].id + j + '" value="' + productList[i].id + '" checked>&nbsp;&nbsp;';
		}
		else {
			list += '<input class="myCheckbox' + j + '" type="checkbox" id="chkVAS' + productList[i].id + j + '" value="' + productList[i].id + '" onchange="checkProduct(' + productList[i].id + "," + j + ')">&nbsp;&nbsp;';
		}
		list += msg + '</label></br>';
	}
	return list;
}

function checkProduct(pId, i) {
	var sId = "0";
	var temp = productList.filter(p => p.id == pId);
	if (temp.length > 0) {
		sId = temp[0].aServiceId;
	}
	console.log(pId, "-", sId);
	if (sId != "0") {
		var arrIds = sId.split(',');
		for (var j = 0; j < arrIds.length; j++) {
			var ser = parseInt(arrIds[j]);
			if ($("#chkVAS" + pId + i).is(':checked')) {
				$("#chkVAS" + ser + i).prop('checked', false);
				$("#chkVAS" + ser + i).attr('disabled', true);
			}
			else {
				$("#chkVAS" + ser + i).attr('disabled', false);
			}
		}
	}
	else {
		$("#chkVAS" + pId + i).attr('disabled', false);
	}
	var selectedValues = [];
	$('.myCheckbox' + i + ':checked').each(function () {
		selectedValues.push($(this).val());
	});
	/*if(selectedValues.length > 0)
	{
		$("#divDis_"+i).show();
	}*/
}
/*function checkId(no, id)
{
	console.log(id);
	var flag = 0;
	//var arrRelation = ["Main Applicant","Spouse / In-law","Child1","Child2","Child3"];
	//var arrRelationId = ["0","1","2","3","4"];
	for(var i=1;i<no;i++)
	{
		var rId = $("#ddlRelation"+ i).val();
		console.log(i,"=",rId);
		if(parseInt(rId) == id)
		{
			flag = 1;
		}
	}
	return flag;
}*/
function loadRelation(id) {
	var list = "";
	$("#ddlRelation" + id).empty();
	list += "<option value='0'>---Select---</option>";
	for (let [key, value] of RelationMap) {
		list += "<option value='" + key + "'>" + value + "</select>";
	}
	$("#ddlRelation" + id).append(list);
}
/*function loadRelation1(id)
{
	var list = "", j = 0;
	
	var arrRelationId = ["0","1","2","3","4"];
	$("#ddlRelation"+i).empty();
	for(var i=1;i<=4;i++)
	{
		j = i+1;
		list += "<option value='"+ j + "'>"+ arrRelation[i] +"</option>";
		/*var chkId = parseInt(arrRelationId[i]) + 1;
		var flag = checkId(i,chkId);
		if(flag == 0)
		{
			j = i+1;
			list += "<option value='"+ j + "'>"+ arrRelation[i] +"</option>";
		}*/
/*}
$("#ddlRelation"+i).append(list);
}*/
function getOptions(id) {
	var arrRelation = ["Main Applicant", "Spouse / In-law", "Child1", "Child2", "Child3"];
	var arrRelationId = ["0", "1", "2", "3", "4"];
	var list = "", j = 0, st = 0, end = 0, len = 0;
	len = arrRelation.length;
	if (id == 1) {
		st = 0;
		end = id;
	}
	else {
		st = id - 1;
		end = len;
	}
	for (var i = st; i < end; i++) {
		j = i + 1;
		list += "<option value='" + j + "'>" + arrRelation[i] + "</option>";
	}
	return list;
}
function onChangeNationality(nId, i) {
	$("#divGC" + i).hide();
	if (nId > 0) {
		if (nId == 2) {
			$("#divGC" + i).show();
		}
	}
}
function onChangeLegal(lId, i) {
	$("#divLegal" + i).hide();
	if (lId > 0) {
		if (lId == 1) {
			$("#divLegal" + i).show();
		}
	}
}
function onChangePreviousVisa(vId, i) {
	var yrs = 3;
	var cId = $("#ddlCategory" + i).val();
	if (cId > 0) {
		$("#ddlCategory" + i).attr('disabled', true);
		if (cId == 1 || cId == 3) {
			yrs = 3;
		}
		else if (cId == 2) {
			if (vId == 5) {
				yrs = 5;
			}
			else {
				yrs = 3;
			}
		}

		if (vId == -1 || vId == 0) {
			$("#divPreDt" + i).hide();
			$("#divPreVisa" + i).hide();
		}
		else {
			$("#divPreVisa" + i).show();
			$("#divPreDt" + i).show();
			$('#txtPreIssue' + i).datetimepicker({
				format: "Y-m-d",
				timepicker: false,
				minDate: new Date(new Date().setFullYear(new Date().getFullYear() - yrs)),
				maxDate: new Date(),
				autoclose: true,
				scrollInput: false,
				yearStart: new Date().getFullYear() - yrs,
				yearEnd: new Date().getFullYear()
			});
		}
	}
	else {
		$("#ddlCategory" + i).css('border-color', 'red');
		$("#ddlCategory" + i).focus();
		$("#ddlPreVisa" + i).val("-1");
	}
}
function ShowPED(i) {
	$("#txtPED" + i).datetimepicker("show");
}
function ShowDOB(i) {
	$("#txtDOB" + i).datetimepicker("show");
}
function ShowIssueDt(i) {
	$("#txtIssue" + i).datetimepicker("show");
}
function ShowPreIssueDt(i) {
	$("#txtPreIssue" + i).datetimepicker("show");
}
function ShowDeptDt(i) {
	$("#txtDeptDt" + i).datetimepicker("show");
}
function ShowAppDt() {
	$("#txtAppDt").datetimepicker("show");
}
function convertDMYtoYMD(dateStr) {
	const [day, month, year] = dateStr.split('-');
	return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}
function isPriorToThreeYears(dateString) {
	const givenDate = new Date(dateString);
	const threeYearsAgo = new Date();
	threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
	console.log(givenDate, "-", threeYearsAgo);
	return givenDate < threeYearsAgo;
}
function CalculateAge(i) {
	var age = 0;
	var rel = $("#ddlRelation" + i).val();
	console.log(i, "-", rel);
	if (rel == 1) {
		var dob = $("#txtDOB" + i).val();
		var age = GetAge(dob);
		console.log(age);
		/*var $input = $("#txtDOB" + i);
		if (age < 18) 
		{
			// Only show alert if not already shown
			if (!$input.data("alerted")) {
				alert("Not Eligible");
				$input.data("alerted", true);
			}
		} 
		else 
		{
			// Reset alert flag if age is valid
			$input.data("alerted", false);
		}*/
	}
	return age;
}
function GetAge(birthDate) {
	var currentDate = new Date();
	var birthDate = new Date(birthDate);
	var age = currentDate.getFullYear() - birthDate.getFullYear();
	var monthDiff = currentDate.getMonth() - birthDate.getMonth();
	if (monthDiff < 0 || (monthDiff === 0 && currentDate.getDate() < birthDate.getDate())) {
		age--;
	}
	return age;
}
function CalculateSlotDate(id) {
	console.log(id);
	var i = id.substring(9);
	console.log(id, "=", i);
	var dDt = $("#txtDeptDt" + i).val();
	console.log(dDt);
	console.log(VACList);
	var vId = $("#ddlCity").val();
	var temp = VACList.filter(c => c.vac_id == vId);
	console.log(temp);
	var nextDt = "";
	if (temp.length > 0) {
		nextDt = temp[0].nextTime;
		var dt1 = new Date(dDt);
		var parts = nextDt.split("/");
		var formatted = parts[2] + "-" + parts[1].padStart(2, "0") + "-" + parts[0].padStart(2, "0");
		console.log(formatted);
		var dt2 = new Date(formatted);
		var diffInMs = dt1.getTime() - dt2.getTime();
		var diffInDays = diffInMs / (1000 * 60 * 60 * 24);
		console.log("Difference in days:", diffInDays);
	}
	console.log(dDt, "-", nextDt);

}
function CalculatePreIssueDate(id) {
	var i = id.substring(11);
	console.log(id, "=", i);
	var preIssue = $("#txtPreIssue" + i).val();
	/*console.log(preIssue);
	console.log(isPriorToThreeYears("2020-05-20")); // true if prior to 3 years
	console.log(isPriorToThreeYears("2023-05-20")); // false if within 3 years*/

	var res = isPriorToThreeYears(preIssue);
	console.log(res);
	/*var now = new Date();
	var threeYearsAgo = new Date();
	threeYearsAgo.setFullYear(now.getFullYear() - 3);
	console.log(threeYearsAgo);
	console.log(new Date(preIssue));
	if(new Date(preIssue) < threeYearsAgo)
	{
		console.log("T");
	}
	else
	{
		console.log("F");
	}*/
}
function CalculateIssueDate(id) {
	var i = id.substring(8);
	var doi = $("#txtIssue" + i).val();

	if (doi != "") {
		var days = CalculateIssueDays(doi);
		console.log("days=", days);
		if (Priority == 0) {
			if (days > 183) {
				alert("Your Nulla Osta is expired. Unable to proceed.");
				$("#txtIssue" + i).val("");
				$("#txtIssue" + i).val("");
				$("#txtIssue" + i).css('border-color', 'red');
				$("#txtIssue" + i).focus();
				return false;
			}
		}
		else {
			if (days >= 167 && days <= 183) //changed from 169 to 167 on 09-04-2025 as instructed by Rajkumar
			{
			}
			else {
				alert("This Nulla Osta is not eligible to proceed with the Submission on priority Queue.");
				$("#txtIssue" + i).val("");
				$("#txtIssue" + i).val("");
				$("#txtIssue" + i).css('border-color', 'red');
				$("#txtIssue" + i).focus();
				return false;
			}
		}
	}
}
function CalculateIssueDays(doi) {
	var curdate = new Date();

	var dt1 = new Date(doi);
	var dt2 = new Date(curdate);

	var time_difference = dt2.getTime() - dt1.getTime();
	var result = time_difference / (1000 * 60 * 60 * 24);

	var days = Math.floor(result);
	//days = days + 1;
	return days;
}
function EditApplicant(i) {
	$("#txtFirstName" + i).attr('disabled', false);
	$("#txtLastName" + i).attr('disabled', false);
	$("#txtDOB" + i).attr('disabled', false);
	$("#txtIssue" + i).attr('disabled', false);
	$("#txtWorkPermit" + i).attr('disabled', false);
	$("#txtPassport" + i).attr('disabled', false);
	$("#txtMobile" + i).attr('disabled', false);
	$("#txtNullaFN" + i).attr('disabled', false);
	$("#txtPassportFN" + i).attr('disabled', false);

	$("#ddlCategory" + i).attr('disabled', false);
	$("#ddlPreVisa" + i).attr('disabled', false);
	$("#txtPreIssue" + i).attr('disabled', false);
	$("#ddlLegal" + i).attr('disabled', false);
	$("#ddlIsTax" + i).attr('disabled', false);
	$("#txtTax" + i).attr('disabled', false);
	$("#ddlNationality" + i).attr('disabled', false);
	$("#txtDeptDt1").attr('disabled', false);
	$("#txtAppDt" + i).attr('disabled', false);
	$("#ddlPreTime" + i).attr('disabled', false);

	$("#btnEdit_" + i).hide();
	$("#btnApp_" + i).show();
}
function DisableFields(i) {
	$("#txtFirstName" + i).attr('disabled', true);
	$("#txtLastName" + i).attr('disabled', true);
	$("#txtDOB" + i).attr('disabled', true);

	$("#txtIssue" + i).attr('disabled', true);
	$("#txtWorkPermit" + i).attr('disabled', true);
	$("#txtPassport" + i).attr('disabled', true);
	$("#txtMobile" + i).attr('disabled', true);
	$("#txtNullaFN" + i).attr('disabled', true);
	$("#txtPassportFN" + i).attr('disabled', true);

	$("#ddlRelation" + i).attr('disabled', true);
	$("#ddlCategory" + i).attr('disabled', true);
	$("#ddlPreVisa" + i).attr('disabled', true);
	$("#txtPreIssue" + i).attr('disabled', true);
	$("#ddlLegal" + i).attr('disabled', true);
	$("#ddlIsTax" + i).attr('disabled', true);
	$("#txtTax" + i).attr('disabled', true);
	$("#ddlNationality" + i).attr('disabled', true);
	$("#txtDeptDt1").attr('disabled', true);
	$("#txtAppDt" + i).attr('disabled', true);
	$("#ddlPreTime" + i).attr('disabled', true);

	var rId = $("#ddlRelation" + i).val();
	var dId = parseInt(rId);
	console.log("RM-", i, "-", rId, "-", dId);
	RelationMap.delete(dId);
	console.log("****", RelationMap);
}
function CheckDuplicatePassport(no) {
	var res = true;
	var arrName = [];
	for (var i = 1; i <= no; i++) {
		var fn = $("#txtPassport" + i).val().trim();
		arrName.push(fn);
	}
	arrName.map(x => typeof x === 'string' ? x.toLowerCase() : x);
	var result = Array.from(new Set(arrName));
	if (arrName.length != result.length) {
		res = false;
	}
	if (!res) {
		alert("Duplicate Passport not allowed.");
	}
	return res;
}
function CheckDuplicateNullaOsta(no) {
	var res = true;
	var arrName = [];
	for (var i = 1; i <= no; i++) {
		var fn = $("#txtWorkPermit" + i).val().trim();
		arrName.push(fn);
	}
	arrName.map(x => typeof x === 'string' ? x.toLowerCase() : x);
	var result = Array.from(new Set(arrName));
	if (arrName.length != result.length) {
		res = false;
	}
	if (!res) {
		alert("Duplicate NullaOsta not allowed.");
	}
	return res;
}
function onChangeRelation(rId, i) {
	var cId = $("#ddlCategory1").val();
	if (cId == 2) {
		var list = "", no = 2;
		if (rId == 2) {
			no = 2;
			list += "<option value='0'>---Select---</option>";
		}
		else {
			no = 1;
		}
		$("#ddlCategory" + i).empty();
		for (var j = 0; j < no; j++) {
			list += "<option value='" + visaCategory[j].id + "'>" + visaCategory[j].name + "</option>";
		}
		$("#ddlCategory" + i).append(list);
	}
}
function ShowApplicant(i) {
	var res = ValidateApplicantDetails(i);
	var res1 = CheckDuplicatePassport(i);
	console.log(res, "=", res1);
	if (res == true && res1 == true) {
		var cId = $("#ddlCategory1").val();
		if (cId == 2) //business
		{
			var list = "";
			$("#ddlCategory" + (i + 1)).empty();
			//list += "<option value='0'>---Select---</option>";
			for (var j = 0; j < 1; j++) {
				list += "<option value='" + visaCategory[j].id + "'>" + visaCategory[j].name + "</option>";
			}
			$("#ddlCategory" + (i + 1)).append(list);
		}
		else {
			var cId = $("#ddlCategory1").val();
			var list = "";
			$("#ddlCategory" + (i + 1)).empty();
			var temp = visaCategory.filter(c => c.id == cId);
			if (temp.length > 0) {
				list += "<option value='" + temp[0].id + "'>" + temp[0].name + "</option>";
			}
			$("#ddlCategory" + (i + 1)).append(list);
		}
		$("#divShow" + (i + 1)).show();
		isLoadTime = 0;
		$("#currentId").val(i + 1);
		var vId = $("#ddlCity").val();
		var slotDt = $("#txtAppDt" + i).val();
		var slotTm = $("#ddlPreTime" + i).val();
		DisableFields(i);
		loadRelation(i + 1);
		$("#Applicant" + i).removeClass("show");
		$("#btnApplicant" + i).addClass("accordion-button collapsed");
		$("#btnApplicant" + (i + 1)).removeClass("collapsed");
		$("#Applicant" + (i + 1)).addClass("accordion-collapse collapse show");
		$("#btnApp_" + i).hide();
	}
}
function DisableButtons() {
	var no = $("#ddlAppNo").val();
	for (var i = 1; i <= no; i++) {
		$("#btnApp_" + i).hide();
		$("#btnEdit_" + i).hide();
		$("#btnBack_" + i).hide();

		$("#txtFirstName" + i).attr('disabled', true);
		$("#txtLastName" + i).attr('disabled', true);
		$("#txtDOB" + i).attr('disabled', true);
		$("#txtIssue" + i).attr('disabled', true);
		$("#txtWorkPermit" + i).attr('disabled', true);
		$("#txtPassport" + i).attr('disabled', true);
		$("#txtEmail" + i).attr('disabled', true);
		$("#txtMobile" + i).attr('disabled', true);
		$("#txtNullaFN" + i).attr('disabled', true);
		$("#txtPassportFN" + i).attr('disabled', true);
		$("img").attr("onclick", "");
	}
}
function ContinueConfirmAction(id) {
	$("#myModalContinue").modal('hide');
	var i = $("#currentId").val();
	if (id == 1) {
		//var r = ValidateApplicantDetails(i);
		//console.log(r);
		var res = ValidateApplicantDetails(i);
		var res1 = CheckDuplicatePassport(i);
		console.log(res, "-", res1);
		if (res == true && res1 == true) {
			DisableButtons();
			$("#btn_continue").hide();
			$("#divSubmitBtn").show();
			/*var vId = $("#ddlCity").val();
			var slotDt = $("#txtAppDt"+i).val();
			var slotTm = $("#ddlPreTime"+i).val();*/
		}
	}
}
function ContinueSubmit(i) {
	$("#myModalContinue").modal('show');
	$("#currentId").val(i);
	/*var res = ValidateApplicantDetails(i);
	var res1 = CheckDuplicatePassport(i);
	var res2 = CheckDuplicateNullaOsta(i);
	if(res == true && res1 == true && res2 == true)
	{
		DisableButtons();
		$("#btn_continue").hide();
		$("#divSubmitBtn").show();
	}*/
}
function PreviousApplicant(i) {
	$("#Applicant" + i).removeClass("show");
	$("#btnApplicant" + i).addClass("accordion-button collapsed");
	$("#btnApplicant" + (i - 1)).removeClass("collapsed");
	$("#Applicant" + (i - 1)).addClass("accordion-collapse collapse show");

	$("#btnEdit_" + (i - 1)).show();
}
function ValidateApplicantDetails(i) {
	var res = true;
	var cId = $("#ddlCity").val();
	res = ValidateFields("#ddlCity", cId, 8, "City");
	if (res) {
		var rel = $("#ddlRelation" + i).val().trim();
		res = ValidateFields("#ddlRelation" + i, rel, 8, "Relationship");
	}
	if (res) {
		var fn = $("#txtFirstName" + i).val().trim();
		res = ValidateFields("#txtFirstName" + i, fn, 1, "FirstName");
	}
	if (res) {
		var ln = $("#txtLastName" + i).val().trim();
		res = ValidateFields("#txtLastName" + i, ln, 1, "LastName");
	}
	if (res) {
		var dob = $("#txtDOB" + i).val().trim();
		var rel = $("#ddlRelation" + i).val();
		if (rel == 1) {
			var age = CalculateAge(i);
			if (age >= 18) {
				res = ValidateFields("#txtDOB" + i, dob, 9, "DOB");
			}
			else {
				alert("Not Eligible");
				$("#txtDOB" + i).val("");
				$("#txtDOB" + i).css('border-color', 'red');
				$("#txtDOB" + i).focus();
				res = false;
			}
		}
		else {
			res = ValidateFields("#txtDOB" + i, dob, 9, "DOB");
		}
	}
	if (res) {
		var mobile = $("#txtMobile" + i).val().trim();
		res = ValidateFields("#txtMobile" + i, mobile, 2, "MobileNo");
	}
	if (res) {
		var cat = $("#ddlCategory" + i).val().trim();
		res = ValidateFields("#ddlCategory" + i, cat, 8, "Category");
	}
	if (res) {
		var visa = $("#ddlPreVisa" + i).val().trim();
		res = ValidateFields("#ddlPreVisa" + i, visa, 12, "PreviousVisa");
		if (res) {
			if (visa > 0) {
				var issueDt = $("#txtPreIssue" + i).val().trim();
				res = ValidateFields("#txtPreIssue" + i, issueDt, 9, "IssueDate");
				var preVisaFile = $("#upPreVisaFileNames" + i).val().trim();
				res = ValidateFields("#file_preVisa_" + i, preVisaFile, 9, "PreviousVisaFile");
			}
		}
	}
	if (res) {
		var legal = $("#ddlLegal" + i).val().trim();
		res = ValidateFields("#ddlLegal" + i, legal, 8, "Legal");
		if (res) {
			if (legal == 1) {
				var licenceFile = $("#upLicenceFileNames" + i).val().trim();
				res = ValidateFields("#file_lic_" + i, licenceFile, 9, "LicenceFile");
			}
		}
	}
	if (res) {
		var isTax = $("#ddlIsTax" + i).val();
		res = ValidateFields("#ddlIsTax" + i, isTax, 8, "isTax");
		if (isTax == 1) {
			if (res) {
				var amt = $("#txtTax" + i).val().trim();
				res = ValidateFields("#txtTax" + i, amt, 10, "TAXAmount");
				var taxFile = $("#upTaxFileNames" + i).val().trim();
				res = ValidateFields("#file_tax_" + i, taxFile, 9, "TaxFile");
			}
		}
		else if (isTax == 2) {
			var rcFile = $("#upRCFileNames" + i).val().trim();
			res = ValidateFields("#file_rc_" + i, rcFile, 9, "RESIDENCEFile");
		}
	}
	if (res) {
		var nat = $("#ddlNationality" + i).val().trim();
		res = ValidateFields("#ddlNationality" + i, nat, 8, "Nationality");
		if (res) {
			if (nat == 2) {
				var gcFile = $("#upGCFileNames" + i).val().trim();
				res = ValidateFields("#file_gc_" + i, gcFile, 9, "GreenCardFile");
			}
		}
	}
	if (res) {
		var passNo = $("#txtPassport" + i).val().trim();
		res = ValidateFields("#txtPassport" + i, passNo, 4, "PassportNumber");
	}
	if (res) {
		var passFile = $("#upRtnPassFileNames" + i).val().trim();
		res = ValidateFields("#file_pass_" + i, passFile, 9, "PassportFile");
	}
	if (res) {
		var mobile = $("#txtMobile" + i).val().trim();
		res = ValidateFields("#txtMobile" + i, mobile, 2, "Mobile");
	}
	if (i == 1) {
		if (res) {
			var deptDt = $("#txtDeptDt" + i).val().trim();
			res = ValidateFields("#txtDeptDt" + i, deptDt, 9, "DepartureDate");
		}
	}

	if (res) {
		var ped = $("#txtPED" + i).val().trim();
		res = ValidateFields("#txtPED" + i, ped, 9, "PassportExpiryDate");
	}
	/*if(res)
	{
		var appDt = $("#txtAppDt" + i).val().trim();
		res = ValidateFields("#txtAppDt" + i, appDt, 9, "AppointmentDate");
	}
	if(res)
	{
		var tm = $("#ddlPreTime" + i).val().trim();
		res = ValidateFields("#ddlPreTime" + i, tm, 8, "PreferredTime");
	}
	*/

	return res;
}
function GetApplicantDetails(appNo) {
	var appDetails = [];
	var rel = "", fn = "", ln = "", dob = "", nullaNo = "", passNo = "", mobile = "", passFile = "", nullaFile = "", cId = 0, preVisa = 0, issueDt = "", isLegal = 0, amt = 0, nId = 0, appDt = "", appTm = "", deptDt = "", gcFile = "", rcFile = "", preVisaFile = "", isTax = 0, ped = "";
	for (var i = 1; i <= appNo; i++) {
		rel = $("#ddlRelation" + i).val();
		var fn1 = $("#txtFirstName" + i).val().trim();
		var ln1 = $("#txtLastName" + i).val().trim();
		dob = $("#txtDOB" + i).val().trim();
		ped = $("#txtPED" + i).val().trim();
		cId = $("#ddlCategory" + i).val();
		preVisa = $("#ddlPreVisa" + i).val();
		issueDt = $("#txtPreIssue" + i).val().trim();
		isLegal = $("#ddlLegal" + i).val();

		nId = $("#ddlNationality" + i).val();
		isTax = $("#ddlIsTax" + i).val();

		if (isTax == 1) {
			amt = $("#txtTax" + i).val().trim();
		}
		else {
			amt = 0;
		}

		var passNo1 = $("#txtPassport" + i).val().trim();
		mobile = $("#txtMobile" + i).val().trim();
		//appDt = $("#lblAppDt"+i).val().trim();
		deptDt = $("#txtDeptDt1").val().trim();
		//appTm = arrSlotTime[(i-1)];//$("#lblPreTime"+i).val();

		gcFile = $("#upGCFileNames" + i).val().trim();
		passFile = $("#upRtnPassFileNames" + i).val().trim();
		licenceFile = $("#upLicenceFileNames" + i).val().trim();
		taxFile = $("#upTaxFileNames" + i).val().trim();
		preVisaFile = $("#upPreVisaFileNames" + i).val().trim();
		rcFile = $("#upRCFileNames" + i).val().trim();

		fn = fn1.toUpperCase();
		ln = ln1.toUpperCase();
		passNo = passNo1.toUpperCase();



		var str = "8080808080808080";
		var key = CryptoJS.enc.Utf8.parse(str);
		var iv = CryptoJS.enc.Utf8.parse(str);
		var encryptedPass = CryptoJS.AES.encrypt(
			CryptoJS.enc.Utf8.parse(passNo),
			key,
			{ iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
		);


		/*var checkedValues = $(".myCheckbox:checked").map(function() {
			return $(this).val();
		}).get();

		console.log(checkedValues); 
		var vas = selectedValues.join(",");*/

		var selectedValues = [];
		$('.myCheckbox' + i + ':checked').each(function () {
			selectedValues.push($(this).val());
		});

		var params = {
			sponsor: rel,
			first_name: fn,
			last_name: ln,
			dob: dob,
			is_tax_applicable: isTax,
			category_id: cId,
			previous_visa: preVisa,
			prv_visa_issue_date: issueDt,
			is_legal_representative: isLegal,
			total_amt_prv_12month: amt,
			nationality_id: nId,
			passport_number: encryptedPass.toString(),
			mobile_number: mobile,
			departure_date: deptDt,
			green_card_file_name: gcFile,
			passport_file_name: passFile,
			business_license: licenceFile,
			taxation_file_name: taxFile,
			previous_visa_file_name: preVisaFile,
			residence_file_name: rcFile,
			passport_expiry_date: ped,
			order_details: selectedValues
		}
		appDetails.push(params);
	}
	return appDetails;
}
function ValidateAll() {
	var res = true;
	var i = 1, flag = 0;
	var appNo = $("#ddlAppNo").val();
	for (var i = 1; i <= appNo; i++) {
		res = ValidateApplicantDetails(i);
		if (res == false) {
			flag = 1;
			break;
		}
	}
	/*while(i<=appNo.length)
	{
		res = ValidateApplicantDetails(i);
		if(res == false)
		{
			flag = 1;
		}
		i++;
	}*/
	if (flag == 1) {
		res = false;
	}
	return res;
}
function SubmitValues() {
	$("#URL").val(FormSubmissionURL);
	var checkValue = $("#isFrmSubmit").val();
	console.log(checkValue);
	if (checkValue == 0) {
		var res = true;
		var appNo = $("#ddlAppNo").val();
		res = ValidateAll();
		var res1 = CheckDuplicatePassport(appNo);
		if (res == true && res1 == true) {
			var appNo = $("#ddlAppNo").val();
			var rId = $("#ddlRegion").val();
			var cId = $("#ddlCity").val();


			var arrApplicant = GetApplicantDetails(appNo);
			var params = {
				session_id: Session_Id,
				session_token: Session_Token,
				no_of_applicant: appNo,
				region_id: rId,
				city_id: cId,
				priority: 0,
				applicant_details: arrApplicant
			}
			var Parameter = JSON.stringify(params);
			console.log(Parameter);
			FormSubmission(Parameter);
		}
	}
}
function onChangeCheck() {
	if ($('#Chk1').is(':checked')) {
		$("#divSubmit").show();
	}
	else {
		$("#divSubmit").hide();
	}
}
function CheckUploadFileExtn(obj) {

	var Extn = /(.pdf|.jpg|.jpeg)$/i;

	if (obj) {
		if (Extn.test(obj)) {
			return true;
		} else {
			return false;
		}
	} else {
		return true;
	}
}
function loadFile(event, i, type) {
	var fId = "";
	if (type == 4) {
		fId = "#file_gc_" + i;
	}
	else if (type == 5) {
		fId = "#file_lic_" + i;
	}
	else if (type == 1) {
		fId = "#file_pass_" + i;
	}
	else if (type == 2) {
		fId = "#file_tax_" + i;
	}
	else if (type == 3) {
		fId = "#file_preVisa_" + i;
	}
	else if (type == 6) {
		fId = "#file_rc_" + i;
	}
	var te = $(fId).val();
	if (te != '') {
		var myFile1 = $(fId).prop('files');
	}
	var file = event.target.files[0];
	if (file == undefined) {

		console.log("PrevFile", selectedFile.name);
		console.log("No File");
	}
	else {
		var fileName = file.name;
		var fileSize = file.size;

		if (fileSize > MAX_SIZE_BYTES) {
			alert('File size exceeds 10MB. Please select a smaller file.');
			//$("#file_"+ i).replaceWith($("#file_"+ i).val('').clone(true));
		}
		else {
			if (CheckUploadFileExtn(fileName)) {
				if (file) {
					var reader = new FileReader();
					reader.onload = function (e) {
						var base64String = e.target.result;
						UploadFile(base64String, type, fileName, i);
					};
					reader.readAsDataURL(file);
				}
			}
			else {
				alert("Only PDf and JPG allowed.");
				//$("#file_"+ i).replaceWith($("#file_"+ i).val('').clone(true));
			}
		}
	}
}

function formatDate(date) {
	const y = date.getFullYear();
	const m = ('0' + (date.getMonth() + 1)).slice(-2);
	const d = ('0' + date.getDate()).slice(-2);
	return `${y}-${m}-${d}`;
}
function loadDate() {
	var enabledDates = [...new Set(objSlotDt.map(item => item.slotDate.split(" ")[0]))];
	console.log(enabledDates);
	$('#txtAppDt').datetimepicker({
		format: "Y-m-d",
		timepicker: false,
		yearStart: new Date().getFullYear(),
		scrollInput: false,
		beforeShowDay: function (date) {
			//var dateString = date.getFullYear() + '-' + ('0' + (date.getMonth()+1)).slice(-2) + '-'
			+ ('0' + date.getDate()).slice(-2);
			//console.log(dateString);

			const isEnabled = enabledDates.includes(formatDate(date));
			return [isEnabled, isEnabled ? 'highlighted-date' : 'disabled-date'];

			/*if (enabledDates.includes(dateString)) {
				return {
					enabled: true,
					classes: 'highlighted-date',
					tooltip: 'Available date'
				};
			} else {
				return {
					enabled: false,
					classes: 'disabled-date',
					tooltip: 'Unavailable date'
				};
			}*/

		},
		onSelectDate: function (ct, $input) {
			//getSlotTime();
			getSlotTimeList();
		}
	});
}
function getSlotTimeList() {
	var vId = $("#ddlCity").val();
	var dt = $("#txtAppDt").val();
	var no = $("#ddlAppNo").val();
	confirmSlot(vId, dt, no, 0);
}
/*function loadDate_old()
{	
	//var i = CurrentId;
	var i = $("#currentId").val();
	console.log(i,"-",isLoadTime);
	var enabledDates = [...new Set(objSlotDt.map(item => item.slotDate.split(" ")[0]))];
		console.log(enabledDates);
	/*var no = $("#ddlAppNo").val();
	for(var i=1;i<=no;i++)
	{*/
/*$('#txtAppDt'+i).datetimepicker({
	format: "Y-m-d",
	timepicker: false,
	yearStart: new Date().getFullYear(),
	scrollInput: false,
	beforeShowDay: function(date) {
		const isEnabled = enabledDates.includes(formatDate(date));
		return [isEnabled, isEnabled ? '' : 'disabled-date'];
	},
	onSelectDate: function(ct, $input) {				
			getSlotTime(i);					
	}
});
	
//}
}*/
function loadDepartureDate() {
	var dt = $("#txtAppDt").val();
	var appDt = new Date(dt);
	$('#txtDepDt').datetimepicker({
		format: "Y-m-d",
		timepicker: false,
		minDate: new Date(appDt.setDate(appDt.getDate() + 10)),
		maxDate: new Date(appDt.setDate(appDt.getDate() + 180)),
		autoclose: true,
		scrollInput: false,
		onSelectDate: function (ct, $input) {
			var no = $("#ddlAppNo").val();
			BuildApplicantDetails(no);
			$("#ddlCity").attr('disabled', true);
			$("#txtDepDt").attr('disabled', true);
			$("#txtAppDt").attr('disabled', true);
			$('#imgDeptDt').removeAttr('onclick');
			$('#imgAppDt').removeAttr('onclick');
		}
	});
}
function loadSlotTime() {
	var list = "";
	$("#ddlPreTime").empty();
	list += "<option value='0'>---Select---</option>";
	for (var i = 0; i < objSlotTm.length; i++) {
		var tm_ampm = convertAMPM(objSlotTm[i].slotTime);
		//var tm = tm_ampm + " (" + objSlotTm[i].count + ")";
		list += "<option value='" + objSlotTm[i].slotTime + "'>" + tm_ampm + "</option>";
	}
	$("#ddlPreTime").append(list);
}
function showCondifrmDialog(slotTmStr) {
	arrSlotTime = [];
	arrSlotTimeAMPM = [];
	if (slotTmStr.length > 0) {
		arrSlotTime = slotTmStr.split(',');
		var list = "", j = 0;
		var dt = $("#txtAppDt").val();
		$("#tblSlot").empty();
		for (var i = 0; i < arrSlotTime.length; i++) {
			var tm = convertAMPM(arrSlotTime[i]);
			arrSlotTimeAMPM.push(tm);
			j++;
			list += "<tr>";
			list += "<td>" + j + "</td>";
			list += "<td>" + dt + "</td>";
			list += "<td>" + tm + "</td>";
			list += "</tr>";
		}
		$("#tblSlot").append(list);
		$("#myModalConfirmSlot").modal('show');
		console.log("***1***", arrSlotTime);
		console.log("***1***", arrSlotTimeAMPM);
	}
}
function SubmitConfirmActionSlotTime(id) {
	$("#myModalConfirmSlot").modal('hide');
	if (id == 1) {
		$("#txtAppDt").attr('disabled', true);
		loadDepartureDate();
	}
	else {
		$("#txtAppDt").attr('disabled', false);
		$("#txtAppDt").val("");
	}
}
function convertAMPM(timeStr) {
	const [hours, minutes] = timeStr.split(':');
	let hour = parseInt(hours, 10);
	const ampm = hour >= 12 ? 'PM' : 'AM';

	hour = hour % 12;
	hour = hour ? hour : 12; // hour '0' should be '12'

	return `${hour.toString().padStart(2, '0')}:${minutes} ${ampm}`;
}
function ShowLoading() {
	var loader = $('#loader');
	loader.show();

}
function HideLoading() {
	var loader = $('#loader');
	loader.hide();
}

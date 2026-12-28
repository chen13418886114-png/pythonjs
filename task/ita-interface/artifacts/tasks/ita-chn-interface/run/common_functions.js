var objLanStr;
var objLanguage;
var objFormFields;
var strMan = "<span style='color:red;'>*</span>";

function GetLocalStringName(code)
{
	var name = "";	
	var temp = objLanStr.filter(l => l.string_code == code);
	if(temp.length > 0)
	{
		name = temp[0].language_string;
	}
	return name;
}
# PROMPT USER FOR INPUT AND STORE AS userInputUname/Email 

$userInputUname = Read-Host "Enter Your Git Username"
$userInputEmail = Read-Host "Enter Your Git Email"

function Enter-GitLoginDetails {

	param (
		[string]$Uname
		[string]$Email
	)
	git config --global user.name "#Uname"
	git config --global user.email "$Email"
}
# Call function

Enter-GitLoginDetails -Uname $userInputEmail -Email $userInputEmail
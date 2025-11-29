

param(
	[string]$tree,
	[string]$msg
)
cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com"

if ($tree -eq "root") {
	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com"

	git add .
	git commit -m "$msg"
	git push origin master

	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com"
} elseif ($tree -eq "showbox") {
	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com\showbox"

	git add .
	git commit -m "$msg"
	git push origin master

	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com"
} elseif ($tree -eq "ticketstorm") {
	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com\ticketstorm"

	git add .
	git commit -m "$msg"
	git push origin master
	
	cd "C:\Users\blandwidth.admin\documents\project files\blacksitedb.com"
} else {
	pause
}
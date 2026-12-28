# Environment drift matrix

| Surface | Browser baseline | Local runtime | Status |
| --- | --- | --- | --- |
| navigator | zh-CN, Win32, webdriver=false | same | matched |
| screen | 1920x1080, availHeight=1032 | same | matched |
| viewport | 929x917, DPR=1 | same | matched |
| timezone | Asia/Shanghai | host TZ must be set by caller when date formatting is used | documented |
| CommonJS globals | absent | absent in vm context | matched |
| fetch/navigation | browser-enabled | blocked | intentional |

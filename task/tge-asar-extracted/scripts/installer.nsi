; HM NIS Edit Wizard helper defines
!include "MUI2.nsh"
!include "FileFunc.nsh"

; ; MUI Settings
!define MUI_ABORTWARNING

; 欢迎页面
!insertmacro MUI_PAGE_WELCOME

ShowInstDetails show
ShowUnInstDetails show
SpaceTexts show

; electron-builder 标准钩子
!macro customInit
  ; 在安装初始化时执行
!macroend

; 安装脚本
!macro customInstall
  ; 记录安装包名字到注册表
  ; $EXEFILE 包含完整的安装包路径
  ; 提取文件名部分
  ${GetFileName} "$EXEFILE" $R0
  WriteRegStr HKLM "SOFTWARE\${PRODUCT_NAME}" "InstallerFileName" "$R0"
!macroend

; 卸载时清理
!macro customUnInstall
  DeleteRegValue HKLM "SOFTWARE\${PRODUCT_NAME}" "InstallerFileName"
!macroend

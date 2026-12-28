from EoMsgAPI import EoMsgAPI
api = EoMsgAPI(user="13692282825", password="123654")
phont = api.get_phone()
print(phont)
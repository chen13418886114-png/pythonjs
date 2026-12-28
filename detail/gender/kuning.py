# 基础数据
base_password1 = 'E137419363453'
base_phone1 = '008613865524463'

# 初始化 VALUES 子句列表
values_clauses = []

# 生成 VALUES 子句
for i in range(30):
    # 计算自增的 password1 和 phone1
    password1 = f"{int(base_password1[1:]) + i:011d}"  # 去掉'E'后自增并补零
    password1 = f"E{password1}"

    phone1_part = int(base_phone1[5:]) + i  # 去掉'0086'后自增
    phone1 = f"0086{phone1_part:08d}"  # 补零到8位

    # 格式化 VALUES 子句
    values_clause = f"""
('法国', '旅游', '昆明', '2025-09-19', '2025-09-11', NULL, 2, 1, 
 'chen13418886224@163.com', '胡小红', 'HU', 'XIAOHONG', '1967-11-29', 
 '{password1}', '2017-03-27', '2027-03-26', '{phone1}', '女性', 
 '若依科技', 'lin', '2025-03-26 19:42:28', '2025-04-01 17:35:16', '',
 ' [七月. 20][15:30, 16:00]', ' [七月. 26][10:00, 11:30]', '', '旅游看位', 1),
"""
    values_clauses.append(values_clause)

# 输出所有 VALUES 子句
for values_clause in values_clauses:
    print(values_clause)
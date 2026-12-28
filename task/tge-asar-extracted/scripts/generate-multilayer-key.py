#!/usr/bin/env python3
"""
Ed25519 私钥多层加密工具

功能：
  将 Ed25519 私钥文件加密为 C++ 代码中使用的多层加密格式
  
加密层次：
  1. 第一层：XOR with KEY1
  2. 第二层：XOR with KEY2  
  3. 第三层：ROT13 字符变换
  4. 第四层：位反转
  
使用方法：
  python scripts/generate-multilayer-key.py
  
输入文件：
  ed25519-private.pem (或 docs/ed25519-private.pem)
  
输出：
  打印 C++ 代码格式的加密数据（PART1-PART7）
  可直接复制到 src/main/native/dpapiAddon.cpp 中
  
注意：
  - 私钥文件不应提交到代码库
  - 生产环境应使用不同的私钥
  - 加密后的数据可以安全地提交到代码库
"""
import os

def multi_layer_encrypt(data: bytes) -> list:
    """
    多层加密算法（与 C++ 中的解密算法对应）
    注意：这是加密过程，需要逆向 C++ 的解密过程
    """
    XOR_KEY1 = bytes([0x7A, 0x3F, 0x91, 0xC2, 0x5E, 0x88, 0x4D, 0xB6])
    XOR_KEY2 = bytes([0xDE, 0xAD, 0xBE, 0xEF, 0xCA, 0xFE, 0xBA, 0xBE])
    
    encrypted = []
    
    for i, byte in enumerate(data):
        # 逆向第四层: 位反转
        byte = ((byte & 0xAA) >> 1) | ((byte & 0x55) << 1)
        byte = ((byte & 0xCC) >> 2) | ((byte & 0x33) << 2)
        byte = ((byte & 0xF0) >> 4) | ((byte & 0x0F) << 4)
        
        # 逆向第三层: ROT13 变换
        if (byte >= ord('A') and byte <= ord('M')) or (byte >= ord('a') and byte <= ord('m')):
            byte += 13
        elif (byte >= ord('N') and byte <= ord('Z')) or (byte >= ord('n') and byte <= ord('z')):
            byte -= 13
        
        # 逆向第二层: XOR with KEY2
        byte ^= XOR_KEY2[i % len(XOR_KEY2)]
        
        # 逆向第一层: XOR with KEY1
        byte ^= XOR_KEY1[i % len(XOR_KEY1)]
        
        encrypted.append(byte)
    
    return encrypted


def generate_cpp_array(data: list, name: str) -> str:
    """生成 C++ 数组定义"""
    hex_values = ', '.join(f'0x{b:02X}' for b in data)
    return f'constexpr uint8_t {name}[] = {{{hex_values}}};'


def main():
    # 检查私钥文件是否存在
    key_file = 'ed25519-private.pem'
    if not os.path.exists(key_file):
        print(f"❌ 错误: 找不到私钥文件 '{key_file}'")
        print(f"   当前目录: {os.getcwd()}")
        print(f"   请确保私钥文件存在")
        return
    
    # 读取私钥文件
    try:
        with open(key_file, 'r', encoding='utf-8') as f:
            private_key = f.read()
    except Exception as e:
        print(f"❌ 读取私钥文件失败: {e}")
        return
    
    # 转换为字节
    key_bytes = private_key.encode('utf-8')
    
    print(f"✅ 原始私钥长度: {len(key_bytes)} 字节")
    print(f"✅ 私钥内容预览: {private_key[:50]}...")
    
    # 多层加密
    encrypted = multi_layer_encrypt(key_bytes)
    
    # 分段（每段 17 字节）
    chunk_size = 17
    parts = []
    for i in range(0, len(encrypted), chunk_size):
        chunk = encrypted[i:i+chunk_size]
        parts.append(chunk)
    
    print(f"\n✅ 加密后分为 {len(parts)} 段")
    
    # 生成 C++ 代码
    print("\n" + "="*60)
    print("C++ 代码 - 复制以下内容到 dpapiAddon.cpp")
    print("="*60 + "\n")
    
    for i, part in enumerate(parts, 1):
        print(generate_cpp_array(part, f'PART{i}'))
    
    print("\n" + "="*60)
    print("验证信息")
    print("="*60)
    print(f"总字节数: {sum(len(p) for p in parts)}")
    print(f"分段数量: {len(parts)}")
    print(f"原始长度: {len(key_bytes)}")
    
    if sum(len(p) for p in parts) == len(key_bytes):
        print("✅ 长度验证通过")
    else:
        print("⚠️  长度不匹配，请检查")


if __name__ == '__main__':
    main()

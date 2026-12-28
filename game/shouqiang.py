import cv2
import pygame
import random
import sys
import math
from cvzone.HandTrackingModule import HandDetector

# --- 1. 基础配置与全屏设置 ---
pygame.init()

# 尝试获取显示器比例以实现全屏
info = pygame.display.Info()
WIDTH, HEIGHT = info.current_w, info.current_h
# 如果全屏导致调试不便，可以将下行改为：screen = pygame.display.set_mode((1280, 720))
screen = pygame.display.set_mode((WIDTH, HEIGHT), pygame.FULLSCREEN)
pygame.display.set_caption("卡通手势猎魔人 - 灵敏度增强版")
clock = pygame.time.Clock()

# --- 2. 手势识别初始化 ---
# detectionCon: 置信度提高到0.8防止误触
detector = HandDetector(detectionCon=0.8, maxHands=1)
cap = cv2.VideoCapture(0)

# --- 3. 灵敏度与控制参数 (核心修改点) ---
SENSITIVITY = 2.2  # 灵敏度倍率：值越大，手移动一点准星跑得越远
SMOOTH_FACTOR = 0.3  # 平滑系数：值越小越丝滑但略有延迟，值越大跟手越快
prev_x, prev_y = WIDTH // 2, HEIGHT // 2

# --- 4. 颜色与视觉配置 ---
COLOR_BG_SKY = (135, 206, 235)
COLOR_BG_GRASS = (124, 252, 0)
COLOR_UI_TEXT = (255, 255, 255)


# --- 5. 游戏类定义 ---

class Monster:
    def __init__(self):
        self.radius = random.randint(30, 50)
        self.x = random.randint(self.radius, WIDTH - self.radius)
        self.y = -self.radius
        self.speed = random.uniform(3, 7)
        self.color = (random.randint(100, 255), random.randint(100, 255), random.randint(100, 255))
        self.wiggle = 0  # 左右晃动

    def draw(self, surface):
        # 绘制圆滚滚的身体
        self.wiggle += 0.2
        offset_x = math.sin(self.wiggle) * 5
        # 身体阴影
        pygame.draw.circle(surface, (0, 0, 0, 50), (int(self.x + offset_x + 5), int(self.y + 5)), self.radius)
        # 主体
        pygame.draw.circle(surface, self.color, (int(self.x + offset_x), int(self.y)), self.radius)
        # 可爱的白眼球
        eye_x = self.x + offset_x + self.radius // 3
        eye_y = self.y - self.radius // 4
        pygame.draw.circle(surface, (255, 255, 255), (int(eye_x), int(eye_y)), self.radius // 3)
        # 黑瞳孔
        pygame.draw.circle(surface, (0, 0, 0), (int(eye_x + 2), int(eye_y)), self.radius // 6)
        # 腮红
        pygame.draw.circle(surface, (255, 100, 100), (int(self.x + offset_x - self.radius // 2), int(self.y + 5)), 8)

    def update(self):
        self.y += self.speed
        return self.y > HEIGHT + self.radius


class Particle:
    def __init__(self, x, y, color):
        self.x, self.y = x, y
        self.vx = random.uniform(-7, 7)
        self.vy = random.uniform(-7, 7)
        self.life = 255
        self.color = color

    def update(self):
        self.x += self.vx
        self.y += self.vy
        self.life -= 12
        return self.life <= 0

    def draw(self, surface):
        if self.life > 0:
            s = pygame.Surface((8, 8))
            s.set_alpha(self.life)
            s.fill(self.color)
            surface.blit(s, (self.x, self.y))


# --- 6. 主逻辑变量 ---
score = 0
monsters = []
particles = []
shake_amount = 0
spawn_timer = 0

# 字体设置
try:
    font = pygame.font.SysFont("SimHei", 60)
except:
    font = pygame.font.SysFont("Arial", 60)

# --- 7. 主循环 ---
while True:
    # 处理震动偏移
    off_x = random.randint(-shake_amount, shake_amount)
    off_y = random.randint(-shake_amount, shake_amount)
    if shake_amount > 0: shake_amount -= 1

    # 背景绘制
    screen.fill(COLOR_BG_SKY)
    pygame.draw.rect(screen, COLOR_BG_GRASS, (0, HEIGHT * 0.8, WIDTH, HEIGHT * 0.2))

    # 视频获取
    success, img = cap.read()
    if not success: break
    img = cv2.flip(img, 1)

    # 手势检测
    hands, _ = detector.findHands(img, draw=False)
    cursor_pos = None

    if hands:
        # 获取原始坐标 (0.0-1.0)
        # 注意：detector默认返回坐标是基于摄像头分辨率的（通常640x480）
        raw_x = hands[0]["lmList"][8][0] / 640.0
        raw_y = hands[0]["lmList"][8][1] / 480.0

        # --- 灵敏度增强计算 ---
        # 以0.5(中心点)为基准，将偏差值乘以灵敏度
        target_x = WIDTH // 2 + (raw_x - 0.5) * WIDTH * SENSITIVITY
        target_y = HEIGHT // 2 + (raw_y - 0.5) * HEIGHT * SENSITIVITY

        # 边界锁定
        target_x = max(0, min(WIDTH, target_x))
        target_y = max(0, min(HEIGHT, target_y))

        # 平滑插值
        curr_x = prev_x + (target_x - prev_x) * SMOOTH_FACTOR
        curr_y = prev_y + (target_y - prev_y) * SMOOTH_FACTOR

        cursor_pos = (int(curr_x), int(curr_y))
        prev_x, prev_y = curr_x, curr_y

        # 画准星 (卡通风格)
        pygame.draw.circle(screen, (255, 255, 255), cursor_pos, 35, 5)
        pygame.draw.circle(screen, (255, 50, 50), cursor_pos, 10)

    # 怪物生成逻辑
    spawn_timer += 1
    if spawn_timer > 25:  # 每25帧生成一个
        monsters.append(Monster())
        spawn_timer = 0

    # 怪物更新与碰撞
    for m in monsters[:]:
        if m.update():
            monsters.remove(m)
            score = max(0, score - 5)
            continue

        m.draw(screen)

        if cursor_pos:
            dist = math.hypot(m.x - cursor_pos[0], m.y - cursor_pos[1])
            if dist < m.radius + 15:
                # 击中！产生粒子
                for _ in range(15):
                    particles.append(Particle(m.x, m.y, m.color))
                monsters.remove(m)
                score += 10
                shake_amount = 12  # 触发震动

    # 粒子更新
    for p in particles[:]:
        if p.update():
            particles.remove(p)
        else:
            p.draw(screen)

    # UI 渲染
    score_surf = font.render(f"得分: {score}", True, (50, 50, 50))
    screen.blit(score_surf, (50, 50))

    # 全屏震动应用
    if shake_amount > 0:
        temp_surface = screen.copy()
        screen.fill(COLOR_BG_SKY)
        screen.blit(temp_surface, (off_x, off_y))

    # 事件处理
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            cap.release()
            pygame.quit()
            sys.exit()
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_ESCAPE:  # 按ESC键安全退出
                cap.release()
                pygame.quit()
                sys.exit()

    pygame.display.flip()
    clock.tick(60)
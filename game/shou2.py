import cv2
import pygame
import random
import sys
import math
from cvzone.HandTrackingModule import HandDetector

# --- 1. 初始化 ---
pygame.init()
info = pygame.display.Info()
WIDTH, HEIGHT = info.current_w, info.current_h
screen = pygame.display.set_mode((WIDTH, HEIGHT), pygame.FULLSCREEN)
clock = pygame.time.Clock()

# 支持2只手
detector = HandDetector(detectionCon=0.8, maxHands=2)
cap = cv2.VideoCapture(0)

# 灵敏度设置
SENSITIVITY = 2.5
SMOOTH_FACTOR = 0.3
# 用于存储两只手的平滑位置
prev_positions = [[WIDTH // 2, HEIGHT // 2], [WIDTH // 2, HEIGHT // 2]]

# --- 2. 颜色与常量 ---
COLOR_P1 = (0, 191, 255)  # 玩家1：天蓝色
COLOR_P2 = (255, 20, 147)  # 玩家2：深粉色
BOSS_COLOR = (139, 0, 0)  # BOSS：深红色


# --- 3. 游戏对象类 ---

class Monster:
    def __init__(self):
        self.radius = random.randint(30, 50)
        self.x = random.randint(self.radius, WIDTH - self.radius)
        self.y = -self.radius
        self.speed = random.uniform(3, 7)
        self.color = (random.randint(50, 255), random.randint(150, 255), 50)

    def draw(self, surface):
        pygame.draw.circle(surface, self.color, (int(self.x), int(self.y)), self.radius)
        pygame.draw.circle(surface, (255, 255, 255), (int(self.x + 10), int(self.y - 10)), 10)  # 眼睛

    def update(self):
        self.y += self.speed
        return self.y > HEIGHT + self.radius


class Boss:
    def __init__(self):
        self.width = 300
        self.height = 200
        self.x = WIDTH // 2
        self.y = -300
        self.target_y = 150
        self.max_hp = 100
        self.hp = 100
        self.speed = 2
        self.hit_timer = 0  # 受击变色

    def update(self):
        if self.y < self.target_y:
            self.y += self.speed
        if self.hit_timer > 0:
            self.hit_timer -= 1

    def draw(self, surface):
        color = (255, 255, 255) if self.hit_timer > 0 else BOSS_COLOR
        # BOSS 主体
        rect = pygame.Rect(self.x - self.width // 2, self.y - self.height // 2, self.width, self.height)
        pygame.draw.ellipse(surface, color, rect)
        # BOSS 血条
        hp_bar_width = 400
        pygame.draw.rect(surface, (50, 50, 50), (WIDTH // 2 - hp_bar_width // 2, 50, hp_bar_width, 20))
        current_hp_w = int(hp_bar_width * (self.hp / self.max_hp))
        pygame.draw.rect(surface, (255, 0, 0), (WIDTH // 2 - hp_bar_width // 2, 50, current_hp_w, 20))


class Particle:
    def __init__(self, x, y, color):
        self.x, self.y = x, y
        self.vx, self.vy = random.uniform(-8, 8), random.uniform(-8, 8)
        self.life = 255
        self.color = color

    def update(self):
        self.x += self.vx
        self.y += self.vy
        self.life -= 15
        return self.life <= 0


# --- 4. 游戏状态 ---
score = 0
monsters = []
particles = []
boss = None
game_state = "NORMAL"  # NORMAL 或 BOSS
shake = 0
font = pygame.font.SysFont("SimHei", 60)

while True:
    screen.fill((20, 20, 40))  # 深色背景更有氛围

    success, img = cap.read()
    if not success: break
    img = cv2.flip(img, 1)
    hands, _ = detector.findHands(img, draw=False)

    current_cursors = []

    # --- 多人坐标计算 ---
    if hands:
        for i, hand in enumerate(hands):
            # 获取手的中心或食指尖
            raw_x = hand["lmList"][8][0] / 640.0
            raw_y = hand["lmList"][8][1] / 480.0

            target_x = WIDTH // 2 + (raw_x - 0.5) * WIDTH * SENSITIVITY
            target_y = HEIGHT // 2 + (raw_y - 0.5) * HEIGHT * SENSITIVITY

            # 平滑
            curr_x = prev_positions[i][0] + (target_x - prev_positions[i][0]) * SMOOTH_FACTOR
            curr_y = prev_positions[i][1] + (target_y - prev_positions[i][1]) * SMOOTH_FACTOR

            p_pos = (int(curr_x), int(curr_y))
            prev_positions[i] = [curr_x, curr_y]
            current_cursors.append(p_pos)

            # 画不同玩家的准星
            p_color = COLOR_P1 if i == 0 else COLOR_P2
            pygame.draw.circle(screen, p_color, p_pos, 40, 5)
            pygame.draw.circle(screen, (255, 255, 255), p_pos, 10)

    # --- BOSS 出现逻辑 ---
    if score >= 100 and game_state == "NORMAL":
        game_state = "BOSS"
        boss = Boss()
        monsters.clear()

    # --- 战斗逻辑 ---
    if game_state == "NORMAL":
        if random.random() < 0.05:  # 随机生成小怪
            monsters.append(Monster())

        for m in monsters[:]:
            if m.update():
                monsters.remove(m)
            else:
                m.draw(screen)
                for c_pos in current_cursors:
                    if math.hypot(m.x - c_pos[0], m.y - c_pos[1]) < m.radius + 20:
                        for _ in range(10): particles.append(Particle(m.x, m.y, m.color))
                        monsters.remove(m)
                        score += 5
                        shake = 8

    elif game_state == "BOSS" and boss:
        boss.update()
        boss.draw(screen)
        for c_pos in current_cursors:
            # 检测是否击中 BOSS 身体
            boss_rect = pygame.Rect(boss.x - boss.width // 2, boss.y - boss.height // 2, boss.width, boss.height)
            if boss_rect.collidepoint(c_pos):
                boss.hp -= 0.5  # 持续打击掉血
                boss.hit_timer = 5
                shake = 5
                if random.random() > 0.8:
                    particles.append(Particle(c_pos[0], c_pos[1], (255, 255, 255)))

        if boss.hp <= 0:
            for _ in range(50): particles.append(Particle(boss.x, boss.y, BOSS_COLOR))
            score += 500
            boss = None
            game_state = "NORMAL"
            shake = 50  # 击杀大震动

    # 粒子更新
    for p in particles[:]:
        if p.update():
            particles.remove(p)
        else:
            pygame.draw.circle(screen, p.color, (int(p.x), int(p.y)), 4)

    # UI
    txt = font.render(f"SCORE: {score}", True, (255, 255, 255))
    screen.blit(txt, (50, 50))
    if game_state == "BOSS":
        warning = font.render("!!! BOSS APPEARED !!!", True, (255, 0, 0))
        screen.blit(warning, (WIDTH // 2 - 250, HEIGHT - 100))

    # 震动
    if shake > 0:
        s_surf = screen.copy()
        screen.blit(s_surf, (random.randint(-shake, shake), random.randint(-shake, shake)))
        shake -= 1

    for event in pygame.event.get():
        if event.type == pygame.QUIT or (event.type == pygame.KEYDOWN and event.key == pygame.K_ESCAPE):
            cap.release()
            pygame.quit()
            sys.exit()

    pygame.display.flip()
    clock.tick(60)
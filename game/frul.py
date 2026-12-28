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

detector = HandDetector(detectionCon=0.8, maxHands=2)
cap = cv2.VideoCapture(0)

# 灵敏度设置
SENSITIVITY = 2.5
SMOOTH_FACTOR = 0.3
prev_positions = [[WIDTH // 2, HEIGHT // 2], [WIDTH // 2, HEIGHT // 2]]  # 存储两只手的平滑位置

# 用于记录上一次的切割点，实现轨迹线段检测
last_cursor_pos = [None, None]  # [player1_last_pos, player2_last_pos]

# --- 2. 颜色与常量 ---
COLOR_P1 = (0, 191, 255)  # 玩家1：天蓝色
COLOR_P2 = (255, 20, 147)  # 玩家2：深粉色
BOSS_COLOR = (139, 0, 0)  # BOSS：深红色
CUT_LINE_COLOR = (255, 255, 0)  # 切割线颜色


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

    # --- 新增：线段与圆形碰撞检测 ---
    def check_cut(self, p1, p2):  # p1, p2 是线段的两个端点 (x,y)
        # 将线段转换为相对于圆心的坐标
        lp1 = (p1[0] - self.x, p1[1] - self.y)
        lp2 = (p2[0] - self.x, p2[1] - self.y)

        # 计算线段方向向量
        dx, dy = lp2[0] - lp1[0], lp2[1] - lp1[1]

        # 如果线段是点，直接检测点是否在圆内
        if dx == 0 and dy == 0:
            return math.hypot(lp1[0], lp1[1]) <= self.radius

        # 计算二次方程的系数 A, B, C (求线段与圆的交点)
        a = dx * dx + dy * dy
        b = 2 * (lp1[0] * dx + lp1[1] * dy)
        c = lp1[0] * lp1[0] + lp1[1] * lp1[1] - self.radius * self.radius

        delta = b * b - 4 * a * c
        if delta < 0:
            return False  # 无交点

        t1 = (-b - math.sqrt(delta)) / (2 * a)
        t2 = (-b + math.sqrt(delta)) / (2 * a)

        # 检查交点是否在线段范围内 (0 <= t <= 1)
        if (0 <= t1 <= 1) or (0 <= t2 <= 1):
            return True

        # 如果线段两端都在圆外，但圆在两点之间（线段穿过圆）
        # 这种情况可以通过检查圆心到线段的垂直距离来判断，但上面的求根已经足够
        # 另一种情况是线段完全在圆内，也算切割
        if math.hypot(lp1[0], lp1[1]) < self.radius and math.hypot(lp2[0], lp2[1]) < self.radius:
            return True

        return False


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
        rect = pygame.Rect(self.x - self.width // 2, self.y - self.height // 2, self.width, self.height)
        pygame.draw.ellipse(surface, color, rect)

        hp_bar_width = 400
        pygame.draw.rect(surface, (50, 50, 50), (WIDTH // 2 - hp_bar_width // 2, 50, hp_bar_width, 20))
        current_hp_w = int(hp_bar_width * (self.hp / self.max_hp))
        pygame.draw.rect(surface, (255, 0, 0), (WIDTH // 2 - hp_bar_width // 2, 50, current_hp_w, 20))

    # BOSS 不需要像小怪一样被“切割”，它需要被“打击”
    def check_hit(self, cursor_pos):
        boss_rect = pygame.Rect(self.x - self.width // 2, self.y - self.height // 2, self.width, self.height)
        return boss_rect.collidepoint(cursor_pos)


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

    def draw(self, surface):
        if self.life > 0:
            pygame.draw.circle(surface, self.color, (int(self.x), int(self.y)), 4)


# --- 4. 游戏状态 ---
score = 0
monsters = []
particles = []
boss = None
game_state = "NORMAL"  # NORMAL 或 BOSS
shake = 0
font = pygame.font.SysFont("SimHei", 60)

# --- 5. 主循环 ---
while True:
    screen.fill((20, 20, 40))

    success, img = cap.read()
    if not success: break
    img = cv2.flip(img, 1)
    hands, _ = detector.findHands(img, draw=False)

    current_cursors = []

    if hands:
        for i, hand in enumerate(hands):
            # 获取手的中心或食指尖
            raw_x = hand["lmList"][8][0] / 640.0
            raw_y = hand["lmList"][8][1] / 480.0

            target_x = WIDTH // 2 + (raw_x - 0.5) * WIDTH * SENSITIVITY
            target_y = HEIGHT // 2 + (raw_y - 0.5) * HEIGHT * SENSITIVITY

            curr_x = prev_positions[i][0] + (target_x - prev_positions[i][0]) * SMOOTH_FACTOR
            curr_y = prev_positions[i][1] + (target_y - prev_positions[i][1]) * SMOOTH_FACTOR

            p_pos = (int(curr_x), int(curr_y))
            prev_positions[i] = [curr_x, curr_y]
            current_cursors.append(p_pos)

            p_color = COLOR_P1 if i == 0 else COLOR_P2
            pygame.draw.circle(screen, p_color, p_pos, 40, 5)
            pygame.draw.circle(screen, (255, 255, 255), p_pos, 10)

            # --- 玩家1或玩家2的切割逻辑 ---
            if last_cursor_pos[i] is not None:
                # 绘制切割轨迹（可选，可以不画）
                pygame.draw.line(screen, CUT_LINE_COLOR, last_cursor_pos[i], p_pos, 5)

                # 检查所有小怪是否被切割
                for m in monsters[:]:
                    if m.check_cut(last_cursor_pos[i], p_pos):
                        for _ in range(10): particles.append(Particle(m.x, m.y, m.color))
                        monsters.remove(m)
                        score += 10
                        shake = 8

            last_cursor_pos[i] = p_pos  # 更新上一个位置

    else:  # 如果手不在画面中，重置上一个位置
        last_cursor_pos = [None, None]

    # --- BOSS 出现逻辑 ---
    if score >= 100 and game_state == "NORMAL":
        game_state = "BOSS"
        boss = Boss()
        monsters.clear()  # 清除小怪

    # --- 战斗逻辑 ---
    if game_state == "NORMAL":
        if random.random() < 0.05:  # 随机生成小怪
            monsters.append(Monster())

        for m in monsters[:]:
            if m.update():
                monsters.remove(m)
            else:
                m.draw(screen)

    elif game_state == "BOSS" and boss:
        boss.update()
        boss.draw(screen)
        for c_pos in current_cursors:
            if boss.check_hit(c_pos):
                boss.hp -= 0.5  # 持续打击掉血
                boss.hit_timer = 5
                shake = 5
                if random.random() > 0.8:  # 偶尔产生打击粒子
                    particles.append(Particle(c_pos[0], c_pos[1], (255, 255, 255)))

        if boss.hp <= 0:
            for _ in range(50): particles.append(Particle(boss.x, boss.y, BOSS_COLOR))
            score += 500
            boss = None
            game_state = "NORMAL"
            shake = 50

    # 粒子更新
    for p in particles[:]:
        if p.update():
            particles.remove(p)
        else:
            p.draw(screen)

    # UI
    txt = font.render(f"SCORE: {score}", True, (255, 255, 255))
    screen.blit(txt, (50, 50))
    if game_state == "BOSS":
        warning = font.render("!!! BOSS FIGHT !!!", True, (255, 0, 0))
        screen.blit(warning, (WIDTH // 2 - warning.get_width() // 2, HEIGHT - 100))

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
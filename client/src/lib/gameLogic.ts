interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: 'coin' | 'obstacle' | 'superrare';
  sprite?: HTMLImageElement;
  points?: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
}

interface HandState {
  x: number;
  y: number;
  isGrabbing: boolean;
  grabRadius: number;
}

interface GameCallbacks {
  onCoinCatch: () => void;
  onObstacleHit: () => void;
  onScoreUpdate: (score: number) => void;
}

export class GameLogic {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private callbacks: GameCallbacks;
  
  private hand: HandState;
  private objects: GameObject[];
  private stars: Star[];
  private isRunning: boolean = false;
  private lastSpawnTime: number = 0;
  private spawnInterval: number = 2000; // 2 seconds
  private score: number = 0;
  
  // Hand Sprites  
  private handRestSprite: HTMLImageElement | null = null;
  private handGrabSprite: HTMLImageElement | null = null;
  private coinSprite: HTMLImageElement | null = null;
  private obstacleSprite: HTMLImageElement | null = null;
  private superRareSprite: HTMLImageElement | null = null;
  
  constructor(canvas: HTMLCanvasElement, callbacks: GameCallbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.callbacks = callbacks;
    
    this.hand = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      isGrabbing: false,
      grabRadius: 40, // Increased grab radius for bigger hand
    };
    
    this.objects = [];
    this.stars = [];
    
    this.initStars();
    
    this.loadSprites();
    this.setupEventListeners();
  }
  
  private initStars() {
    // Create background stars
    for (let i = 0; i < 50; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.8 + 0.2,
      });
    }
  }

  private async loadSprites() {
    // Load hand sprites
    this.handRestSprite = new Image();
    this.handRestSprite.src = "/sprites/hand-rest.png";
    
    this.handGrabSprite = new Image();
    this.handGrabSprite.src = "/sprites/hand-grab.png";
    
    // Load coin sprite (Monad - 1 point)
    this.coinSprite = new Image();
    this.coinSprite.src = "/sprites/monad-coin.png";
    
    // Load obstacle sprite (Dogeloaf breaker)
    this.obstacleSprite = new Image();
    this.obstacleSprite.src = "/sprites/dogeloaf.png";
    
    // Load super rare sprite (ETH - 45 points)
    this.superRareSprite = new Image();
    this.superRareSprite.src = "/sprites/eth-token.png";
  }
  
  private setupEventListeners() {
    // Mouse events
    this.canvas.addEventListener("mousemove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.hand.x = e.clientX - rect.left;
      this.hand.y = e.clientY - rect.top;
    });
    
    this.canvas.addEventListener("mousedown", () => {
      this.hand.isGrabbing = true;
    });
    
    this.canvas.addEventListener("mouseup", () => {
      this.hand.isGrabbing = false;
    });
    
    // Touch events for mobile
    this.canvas.addEventListener("touchmove", (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const touch = e.touches[0];
      this.hand.x = touch.clientX - rect.left;
      this.hand.y = touch.clientY - rect.top;
    });
    
    this.canvas.addEventListener("touchstart", (e) => {
      e.preventDefault();
      this.hand.isGrabbing = true;
    });
    
    this.canvas.addEventListener("touchend", (e) => {
      e.preventDefault();
      this.hand.isGrabbing = false;
    });
  }
  
  public start() {
    this.isRunning = true;
    this.score = 0;
    this.objects = [];
    this.lastSpawnTime = Date.now();
  }

  private updateStars() {
    // Update star positions
    this.stars.forEach(star => {
      star.y += star.speed;
      
      // Reset star if it goes off screen
      if (star.y > this.canvas.height) {
        star.y = -5;
        star.x = Math.random() * this.canvas.width;
      }
    });
  }
  
  public stop() {
    this.isRunning = false;
  }
  
  public destroy() {
    this.stop();
    // Remove event listeners
    this.canvas.removeEventListener("mousemove", () => {});
    this.canvas.removeEventListener("mousedown", () => {});
    this.canvas.removeEventListener("mouseup", () => {});
    this.canvas.removeEventListener("touchmove", () => {});
    this.canvas.removeEventListener("touchstart", () => {});
    this.canvas.removeEventListener("touchend", () => {});
  }
  
  public update() {
    if (!this.isRunning) return;
    
    const now = Date.now();
    
    // Update stars
    this.updateStars();
    
    // Spawn new objects
    if (now - this.lastSpawnTime > this.spawnInterval) {
      this.spawnObject();
      this.lastSpawnTime = now;
      
      // Gradually increase spawn rate
      this.spawnInterval = Math.max(800, this.spawnInterval - 50);
    }
    
    // Update objects
    this.objects.forEach((obj, index) => {
      obj.y += obj.speed;
      
      // Remove objects that are off screen
      if (obj.y > this.canvas.height + obj.height) {
        this.objects.splice(index, 1);
      }
    });
    
    // Check collisions
    this.checkCollisions();
  }
  
  private spawnObject() {
    const random = Math.random();
    let objectType: 'coin' | 'obstacle' | 'superrare';
    let sprite: HTMLImageElement | undefined;
    let points = 1;
    
    // Super rare ETH spawn (0.5% chance - very rare!)
    if (random < 0.005) {
      objectType = 'superrare';
      sprite = this.superRareSprite || undefined;
      points = 45; // ETH token worth 45 points
    }
    // Obstacle spawn (30% chance - Dogeloaf breaker)
    else if (random < 0.305) {
      objectType = 'obstacle';
      sprite = this.obstacleSprite || undefined;
      points = 0;
    }
    // Regular Monad coin (rest of the time)
    else {
      objectType = 'coin';
      sprite = this.coinSprite || undefined;
      points = 1; // Monad coin worth 1 point
    }
    
    const width = objectType === 'superrare' ? 50 : 40; // ETH token is bigger
    const height = objectType === 'superrare' ? 50 : 40;
    
    const obj: GameObject = {
      x: Math.random() * (this.canvas.width - width),
      y: -height,
      width,
      height,
      speed: Math.random() * 3 + 2, // Speed between 2-5
      type: objectType,
      sprite,
      points,
    };
    
    this.objects.push(obj);
  }
  
  private checkCollisions() {
    this.objects.forEach((obj, index) => {
      const distance = Math.sqrt(
        Math.pow(obj.x + obj.width / 2 - this.hand.x, 2) +
        Math.pow(obj.y + obj.height / 2 - this.hand.y, 2)
      );
      
      if (distance < this.hand.grabRadius && this.hand.isGrabbing) {
        if (obj.type === 'coin' || obj.type === 'superrare') {
          this.score += obj.points || 1;
          this.callbacks.onCoinCatch();
          this.callbacks.onScoreUpdate(this.score);
        } else {
          this.callbacks.onObstacleHit();
          this.stop();
        }
        
        this.objects.splice(index, 1);
      }
    });
  }
  
  public render() {
    // Clear canvas with lighter background
    this.ctx.fillStyle = "#1e293b"; // Lighter slate background
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw moving background stars
    this.ctx.fillStyle = '#ffffff';
    this.stars.forEach(star => {
      this.ctx.globalAlpha = star.opacity;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1; // Reset alpha
    
    // Draw falling objects
    this.objects.forEach((obj) => {
      if (obj.sprite && obj.sprite.complete) {
        // Add glow effect for super rare objects
        if (obj.type === 'superrare') {
          this.ctx.shadowColor = '#fbbf24';
          this.ctx.shadowBlur = 15;
        }
        
        this.ctx.drawImage(obj.sprite, obj.x, obj.y, obj.width, obj.height);
        
        // Reset shadow
        this.ctx.shadowColor = 'transparent';
        this.ctx.shadowBlur = 0;
      } else {
        // Fallback colored rectangles with brighter colors
        let color = '#c084fc'; // Brighter purple for Monad coin
        if (obj.type === 'obstacle') color = '#f59e0b'; // Brighter orange for dogeloaf
        if (obj.type === 'superrare') color = '#8b5cf6'; // Bright purple for ETH
        
        this.ctx.fillStyle = color;
        this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
      }
    });
    
    // Draw hand cursor using Master Hand sprites
    const handSprite = this.hand.isGrabbing ? this.handGrabSprite : this.handRestSprite;
    if (handSprite && handSprite.complete) {
      // Scale the sprites larger
      const size = 80;
      this.ctx.drawImage(
        handSprite,
        this.hand.x - size/2,
        this.hand.y - size/2,
        size,
        size
      );
    } else {
      // Fallback hand representation
      this.ctx.fillStyle = this.hand.isGrabbing ? '#8b5cf6' : '#a78bfa';
      this.ctx.beginPath();
      this.ctx.arc(this.hand.x, this.hand.y, this.hand.grabRadius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    
    // Draw grab radius when grabbing
    if (this.hand.isGrabbing) {
      this.ctx.strokeStyle = 'rgba(167, 139, 250, 0.3)';
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(this.hand.x, this.hand.y, this.hand.grabRadius, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }
}

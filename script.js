window.onload = function () {
  // Paramètres du terrain (grille de 30 x 20 cases de 30px)
  var canvasWidth = 900;
  var canvasHeight = 600;
  var blockSize = 30;
  var widthInBlocks = canvasWidth / blockSize;
  var heightInBlocks = canvasHeight / blockSize;
  var delay = 100; // Vitesse du jeu en millisecondes

  var ctx;
  var snake;
  var apple;
  var score;
  var timeout;

  init();

  // Crée le canvas et lance la première partie
  function init() {
    var canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    canvas.style.border = '30px solid black';
    canvas.style.margin = '50px auto';
    canvas.style.display = 'block';
    canvas.style.backgroundColor = '#ddd';
    document.body.appendChild(canvas);

    ctx = canvas.getContext('2d');
    restart();
  }

  // Boucle principale exécutée à chaque tick
  function refreshCanvas() {
    snake.advance();

    if (snake.checkCollision()) {
      gameOver();
      return;
    }

    if (snake.isEatingApple(apple)) {
      score++;
      snake.ateApple = true;
      // Repositionne la pomme en évitant qu'elle apparaisse sur le serpent
      do {
        apple.setNewPosition();
      } while (apple.isOnSnake(snake));
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawScore();
    snake.draw();
    apple.draw();
    timeout = setTimeout(refreshCanvas, delay);
  }

  function gameOver() {
    ctx.save();
    ctx.font = 'bold 70px sans-serif';
    ctx.fillStyle = '#000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 5;

    var centerX = canvasWidth / 2;
    var centerY = canvasHeight / 2;

    ctx.strokeText('Game Over', centerX, centerY - 180);
    ctx.fillText('Game Over', centerX, centerY - 180);

    ctx.font = 'bold 30px sans-serif';
    ctx.strokeText('Appuyez sur la touche Espace pour rejouer', centerX, centerY - 120);
    ctx.fillText('Appuyez sur la touche Espace pour rejouer', centerX, centerY - 120);
    ctx.restore();
  }

  // Réinitialise le serpent, la pomme et le score
  function restart() {
    clearTimeout(timeout);
    snake = new Snake([[6, 4], [5, 4], [4, 4], [3, 4], [2, 4]], 'right');
    apple = new Apple([10, 10]);
    score = 0;
    refreshCanvas();
  }

  // Affiche le score en filigrane au centre du terrain
  function drawScore() {
    ctx.save();
    ctx.font = 'bold 200px sans-serif';
    ctx.fillStyle = 'gray';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(score.toString(), canvasWidth / 2, canvasHeight / 3);
    ctx.restore();
  }

  function drawBlock(ctx, position) {
    var x = position[0] * blockSize;
    var y = position[1] * blockSize;
    ctx.fillRect(x, y, blockSize, blockSize);
  }

  function Snake(body, direction) {
    this.body = body;
    this.direction = direction;
    this.ateApple = false;

    this.draw = function () {
      ctx.save();
      ctx.fillStyle = '#ff0000';
      for (var i = 0; i < this.body.length; i++) {
        drawBlock(ctx, this.body[i]);
      }
      ctx.restore();
    };

    // Ajoute une case devant la tête et retire la queue (sauf si une pomme vient d'être mangée)
    this.advance = function () {
      var nextPosition = this.body[0].slice();
      switch (this.direction) {
        case 'left':  nextPosition[0] -= 1; break;
        case 'right': nextPosition[0] += 1; break;
        case 'down':  nextPosition[1] += 1; break;
        case 'up':    nextPosition[1] -= 1; break;
        default: throw new Error('Direction invalide');
      }
      this.body.unshift(nextPosition);
      if (!this.ateApple) {
        this.body.pop();
      } else {
        this.ateApple = false;
      }
    };

    // Empêche le serpent de faire demi-tour sur lui-même
    this.setDirection = function (newDirection) {
      var allowedDirections;
      switch (this.direction) {
        case 'left':
        case 'right':
          allowedDirections = ['up', 'down'];
          break;
        case 'up':
        case 'down':
          allowedDirections = ['left', 'right'];
          break;
        default:
          throw new Error('Direction invalide');
      }
      if (allowedDirections.indexOf(newDirection) > -1) {
        this.direction = newDirection;
      }
    };

    // Vérifie si la tête touche un mur ou le reste du corps
    this.checkCollision = function () {
      var head = this.body[0];
      var rest = this.body.slice(1);
      var snakeX = head[0];
      var snakeY = head[1];

      var hitWall = snakeX < 0 || snakeX >= widthInBlocks || snakeY < 0 || snakeY >= heightInBlocks;
      var hitSelf = false;

      for (var i = 0; i < rest.length; i++) {
        if (snakeX === rest[i][0] && snakeY === rest[i][1]) {
          hitSelf = true;
          break;
        }
      }
      return hitWall || hitSelf;
    };

    this.isEatingApple = function (appleToEat) {
      var head = this.body[0];
      return head[0] === appleToEat.position[0] && head[1] === appleToEat.position[1];
    };
  }

  function Apple(position) {
    this.position = position;

    this.setNewPosition = function () {
      var newX = Math.floor(Math.random() * widthInBlocks);
      var newY = Math.floor(Math.random() * heightInBlocks);
      this.position = [newX, newY];
    };

    this.draw = function () {
      ctx.save();
      ctx.fillStyle = '#33cc33';
      ctx.beginPath();
      var radius = blockSize / 2;
      var x = this.position[0] * blockSize + radius;
      var y = this.position[1] * blockSize + radius;
      ctx.arc(x, y, radius, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.restore();
    };

    this.isOnSnake = function (snakeToCheck) {
      for (var i = 0; i < snakeToCheck.body.length; i++) {
        if (this.position[0] === snakeToCheck.body[i][0] && this.position[1] === snakeToCheck.body[i][1]) {
          return true;
        }
      }
      return false;
    };
  }

  // Contrôles clavier (flèches directionnelles + Espace pour rejouer)
  document.addEventListener('keydown', function (e) {
    var newDirection;
    switch (e.key) {
      case 'ArrowLeft':  newDirection = 'left';  break;
      case 'ArrowUp':    newDirection = 'up';    break;
      case 'ArrowRight': newDirection = 'right'; break;
      case 'ArrowDown':  newDirection = 'down';  break;
      case ' ':
        e.preventDefault();
        restart();
        return;
      default:
        return;
    }
    e.preventDefault();
    snake.setDirection(newDirection);
  });
};
import Phaser from 'phaser';
import { StartScene } from './scenes/StartScene';
import { AboutScene } from './scenes/AboutScene';
import { GameScene } from './scenes/GameScene';

const GRAVITY_X = Math.random() * 50;

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 600,
  height: 600,
  backgroundColor: '#242424',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: GRAVITY_X, y: 0 },
      debug: false,
    },
  },
  scene: [StartScene, AboutScene, GameScene],
};

new Phaser.Game(config);

<template>
  <div>
    <audio ref="bgMusic" loop>
      <source src="/music/freedom.ogg" type="audio/ogg">
    </audio>
    
    <div class="music-control" @click="toggleMusic">
      <span class="music-icon">{{ isPlaying ? '🎵' : '🔇' }}</span>
    </div>
    
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isPlaying: false,
      audio: null
    }
  },
  mounted() {
    this.initMusic()
    window.addEventListener('beforeunload', this.saveMusicState)
  },
  beforeUnmount() {
    window.removeEventListener('beforeunload', this.saveMusicState)
    if (this.audio) {
      this.audio.pause()
    }
  },
  methods: {
    initMusic() {
      const savedState = localStorage.getItem('musicPlaying')
      const shouldPlay = savedState === 'true' || savedState === null
      
      this.audio = this.$refs.bgMusic
      if (this.audio) {
        if (shouldPlay) {
          this.playMusic()
        }
      }
    },
    playMusic() {
      if (this.audio) {
        this.audio.play().then(() => {
          this.isPlaying = true
          localStorage.setItem('musicPlaying', 'true')
        }).catch(error => {
          console.log('自动播放被阻止，需要用户交互后才能播放')
          const playOnClick = () => {
            this.audio.play().then(() => {
              this.isPlaying = true
              localStorage.setItem('musicPlaying', 'true')
            })
            document.removeEventListener('click', playOnClick)
          }
          document.addEventListener('click', playOnClick, { once: true })
        })
      }
    },
    toggleMusic() {
      if (this.audio) {
        if (this.isPlaying) {
          this.audio.pause()
          this.isPlaying = false
          localStorage.setItem('musicPlaying', 'false')
        } else {
          this.audio.play()
          this.isPlaying = true
          localStorage.setItem('musicPlaying', 'true')
        }
      }
    },
    saveMusicState() {
      localStorage.setItem('musicPlaying', this.isPlaying)
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

.music-control {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.music-control:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.music-icon {
  font-size: 24px;
  user-select: none;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>

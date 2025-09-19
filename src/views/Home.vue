<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-200 flex items-center justify-center p-6 relative overflow-hidden">
    <!-- Welcome Card -->
    <div
      class="relative bg-white/30 backdrop-blur-xl border border-white/20 rounded-3xl p-10 sm:p-12 shadow-2xl max-w-xl w-full text-center animate-fade-slide"
    >
      <!-- Floating Robot Inside the Card -->
      <div class="flex justify-center mb-4 animate-robot-float relative z-10">
        <div class="relative">
          <!-- Robot Body -->
          <div class="text-5xl sm:text-6xl"></div>
          <!-- Robot Eye / Head -->
          <div class="absolute inset-0 flex justify-center items-center">
            <div class="text-5xl sm:text-6xl animate-head-look pointer-events-none"></div>
          </div>
        </div>
      </div>

      <!-- Heading -->
      <h1 class="text-3xl sm:text-4xl font-bold text-blue-900 mb-3 animate-text-bounce">
        Welcome to
        <img src="/robo.svg" class="h-40 inline-block animate-text-bounce" alt="Robot Icon">
      </h1>

      <!-- Multiade AI with blinking gradient text -->
      <h2
        class="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-300 bg-clip-text text-transparent animate-blink"
      >
        Multiade AI
      </h2>

      <!-- Tagline -->
      <p class="mt-4 text-blue-800 text-opacity-80 text-lg sm:text-xl animate-fade-in-delayed">
        Empowering intelligence with elegance
      </p>

      <!-- Info note -->
      <p class="mt-2 text-blue-900 text-opacity-60 italic text-sm sm:text-base animate-fade-in-delayed-2">
        It is a demo home screen. You can change the UI according to your preferences.
      </p>

      <!-- Button -->
      <button
        class="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-yellow-400 hover:from-pink-600 hover:to-yellow-500 text-white font-semibold rounded-full shadow-md transform hover:scale-105 transition duration-300 animate-fade-in-delayed-3"
      >
        Get Started
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "Home",
};
</script>

<style scoped>
/* Entrance Animations */
@keyframes fade-slide {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes text-bounce {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-6px);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes robot-float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes head-look {
  0%, 100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(10deg);
  }
  50% {
    transform: rotate(-10deg);
  }
  75% {
    transform: rotate(5deg);
  }
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-fade-slide {
  animation: fade-slide 1s ease-out forwards;
}

.animate-text-bounce {
  animation: text-bounce 2s infinite ease-in-out;
}

.animate-fade-in-delayed {
  animation: fade-in 1.2s ease-out forwards;
  animation-delay: 0.5s;
}

.animate-fade-in-delayed-2 {
  animation: fade-in 1.4s ease-out forwards;
  animation-delay: 1s;
}

.animate-fade-in-delayed-3 {
  animation: fade-in 1.6s ease-out forwards;
  animation-delay: 1.5s;
}

.animate-robot-float {
  animation: robot-float 3s ease-in-out infinite;
}

.animate-head-look {
  animation: head-look 4s ease-in-out infinite;
}

.animate-blink {
  animation: blink 2s infinite ease-in-out;
}
</style>


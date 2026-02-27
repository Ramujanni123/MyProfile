@tailwind base;
@tailwind components;
@tailwind utilities;

/* Janni Ramu Portfolio Design System - Modern & Elegant */

@layer base {
  :root {
    /* Core Colors - Soft modern palette */
    --background: 0 0% 99%;
    --foreground: 210 20% 15%;

    --card: 0 0% 100%;
    --card-foreground: 210 20% 15%;

    --popover: 0 0% 100%;
    --popover-foreground: 210 20% 15%;

    /* Primary - Sophisticated purple-blue */
    --primary: 240 50% 28%;
    --primary-foreground: 0 0% 98%;
    --primary-glow: 240 100% 85%;

    /* Secondary - Warm accent */
    --secondary: 25 85% 65%;
    --secondary-foreground: 210 20% 15%;

    /* Muted tones */
    --muted: 220 15% 96%;
    --muted-foreground: 220 8% 46%;

    /* Accent - Soft lavender */
    --accent: 260 20% 92%;
    --accent-foreground: 260 30% 25%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 98%;

    --border: 220 13% 91%;
    --input: 220 13% 91%;
    --ring: 240 50% 28%;

    /* Custom design tokens */
    --star-primary: 45 100% 70%;
    --star-secondary: 200 100% 80%;
    --gradient-hero: linear-gradient(135deg, hsl(240 50% 28% / 0.05), hsl(260 20% 92% / 0.1));
    --gradient-card: linear-gradient(145deg, hsl(0 0% 100%), hsl(220 15% 98%));
    --gradient-accent: linear-gradient(90deg, hsl(240 50% 28%), hsl(25 85% 65%));
    --shadow-elegant: 0 10px 40px -10px hsl(240 50% 28% / 0.1);
    --shadow-hover: 0 20px 60px -10px hsl(240 50% 28% / 0.15);
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    --radius: 0.5rem;

    --sidebar-background: 0 0% 98%;

    --sidebar-foreground: 240 5.3% 26.1%;

    --sidebar-primary: 240 5.9% 10%;

    --sidebar-primary-foreground: 0 0% 98%;

    --sidebar-accent: 240 4.8% 95.9%;

    --sidebar-accent-foreground: 240 5.9% 10%;

    --sidebar-border: 220 13% 91%;

    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-inter;
    overflow-x: hidden;
  }
}

@layer components {
  /* Star Animation Background */
  .stars-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
  }
  
  .star {
    position: absolute;
    width: 2px;
    height: 2px;
    background: hsl(var(--star-primary));
    border-radius: 50%;
    animation: twinkle 3s infinite alternate;
  }
  
  .star:nth-child(even) {
    background: hsl(var(--star-secondary));
    animation-delay: -1.5s;
  }
  
  .star:nth-child(3n) {
    animation-duration: 4s;
    animation-delay: -2s;
  }
  
  /* Portfolio specific components */
  .hero-gradient {
    background: var(--gradient-hero);
  }
  
  .card-gradient {
    background: var(--gradient-card);
    box-shadow: var(--shadow-elegant);
    transition: var(--transition-smooth);
  }
  
  .card-gradient:hover {
    box-shadow: var(--shadow-hover);
    transform: translateY(-4px);
  }
  
  .gradient-text {
    background: var(--gradient-accent);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .section-padding {
    @apply py-16 px-4 md:px-8 lg:px-12;
  }
}

@keyframes twinkle {
  0% {
    opacity: 0.3;
    transform: scale(1);
  }
  100% {
    opacity: 1;
    transform: scale(1.2);
  }
}
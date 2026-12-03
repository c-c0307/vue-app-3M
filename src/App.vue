<template>
  <h1>Hello App!</h1>
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
  <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/Post">Go to Post</RouterLink>
    <RouterLink to="/User">Go to User</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>
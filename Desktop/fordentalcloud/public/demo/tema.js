// Aplica el tema guardado antes de que React monte, para evitar el parpadeo
      // de claro→oscuro al cargar la página.
      (function () {
        try {
          var stored = window.localStorage.getItem('dentalcloud_theme');
          var isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
          if (isDark) document.documentElement.classList.add('dark');
        } catch (e) {}
      })();

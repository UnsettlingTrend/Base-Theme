/**
 * @file
 * Closes the user avatar dropdown on Escape and on clicks or focus outside it.
 */
((Drupal, once) => {
  Drupal.behaviors.utBaseUserMenu = {
    attach(context) {
      once('ut-base-user-menu', '.user-menu', context).forEach((menu) => {
        const closeIfOutside = (event) => {
          if (menu.open && !menu.contains(event.target)) {
            menu.open = false;
          }
        };
        document.addEventListener('click', closeIfOutside);
        document.addEventListener('focusin', closeIfOutside);
        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && menu.open) {
            menu.open = false;
            menu.querySelector('summary').focus();
          }
        });
      });
    },
  };
})(Drupal, once);

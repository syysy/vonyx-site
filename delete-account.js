(function () {
  var CODE_TO_KEY = {
    ACCOUNT_DELETED: 'delete.status.code.ACCOUNT_DELETED',
    INVALID_CREDENTIALS: 'delete.status.code.INVALID_CREDENTIALS',
    RATE_LIMITED: 'delete.status.code.RATE_LIMITED',
    VALIDATION_ERROR: 'delete.status.code.VALIDATION_ERROR',
  };

  var lastStatus = null;
  var isSubmitting = false;

  function t(key) {
    return window.VonyxI18n ? window.VonyxI18n.t(key) : key;
  }

  function init() {
    var form = document.getElementById('deleteForm');
    var submitBtn = document.getElementById('submitBtn');
    var statusBox = document.getElementById('statusBox');
    if (!form || !submitBtn || !statusBox) return;

    function renderStatus() {
      if (!lastStatus) {
        statusBox.className = 'status-box';
        statusBox.replaceChildren();
        return;
      }
      var fallbackKey = lastStatus.isSuccess ? 'delete.status.successDefault' : 'delete.status.errorDefault';
      var message = lastStatus.messageKey
        ? t(lastStatus.messageKey)
        : (lastStatus.fallbackMessage || t(fallbackKey));
      statusBox.className = lastStatus.isSuccess ? 'status-box status-success' : 'status-box status-error';
      statusBox.replaceChildren();
      var strong = document.createElement('strong');
      strong.textContent = t(lastStatus.labelKey) + ' ';
      statusBox.appendChild(strong);
      statusBox.appendChild(document.createTextNode(message));
    }

    document.addEventListener('vonyx:langchange', function () {
      submitBtn.textContent = t(isSubmitting ? 'delete.form.submitting' : 'delete.form.submit');
      renderStatus();
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var email = document.getElementById('email').value.trim();
      var password = document.getElementById('password').value;

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = t('delete.form.submitting');
      lastStatus = null;
      renderStatus();

      try {
        var response = await fetch('https://api.vonyx.sysyy.fr/auth/delete-account', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        });

        var data = await response.json().catch(function () { return {}; });
        var mappedKey = data && typeof data.code === 'string' && Object.prototype.hasOwnProperty.call(CODE_TO_KEY, data.code)
          ? CODE_TO_KEY[data.code]
          : null;

        if (response.ok && data.success) {
          lastStatus = {
            isSuccess: true,
            labelKey: 'delete.status.successLabel',
            messageKey: mappedKey || (!data.message ? 'delete.status.successDefault' : null),
            fallbackMessage: data.message || null,
          };
          form.reset();
        } else {
          var errorKey = mappedKey
            || (response.status === 429 ? CODE_TO_KEY.RATE_LIMITED : null)
            || (response.status === 422 ? CODE_TO_KEY.VALIDATION_ERROR : null);
          lastStatus = {
            isSuccess: false,
            labelKey: 'delete.status.errorLabel',
            messageKey: errorKey || (!(data.message || data.error) ? 'delete.status.errorDefault' : null),
            fallbackMessage: data.message || data.error || null,
          };
        }
      } catch (_) {
        lastStatus = {
          isSuccess: false,
          labelKey: 'delete.status.networkLabel',
          messageKey: 'delete.status.networkMessage',
          fallbackMessage: null,
        };
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = t('delete.form.submit');
        renderStatus();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();

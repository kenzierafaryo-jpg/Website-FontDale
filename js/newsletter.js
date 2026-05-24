// =============================================
//  FONTDALE - Newsletter Form Validation
//  5 Validations using JavaScript (no regex)
// =============================================

(function() {
  'use strict';

  const form = document.getElementById('newsletter-form');
  if (!form) return;

  const formEl = document.getElementById('newsletter-form-fields');
  const successEl = document.getElementById('newsletter-success');

  // ---- HELPER FUNCTIONS ----
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + '-error');
    if (field) field.classList.add('error');
    if (field) field.classList.remove('success');
    if (error) {
      error.textContent = message;
      error.classList.add('visible');
    }
    return false;
  }

  function showSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + '-error');
    if (field) field.classList.remove('error');
    if (field) field.classList.add('success');
    if (error) error.classList.remove('visible');
    return true;
  }

  function clearField(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + '-error');
    if (field) {
      field.classList.remove('error', 'success');
    }
    if (error) error.classList.remove('visible');
  }

  // ---- VALIDATION 1: Full Name ----
  // Rules: not empty, minimum 2 characters, no numbers
  function validateName() {
    const val = (document.getElementById('name') || {}).value || '';
    const trimmed = val.trim();

    if (trimmed.length === 0) {
      return showError('name', 'Full name is required.');
    }
    if (trimmed.length < 2) {
      return showError('name', 'Name must be at least 2 characters.');
    }

    // Check for digits without regex - iterate characters
    for (let i = 0; i < trimmed.length; i++) {
      const code = trimmed.charCodeAt(i);
      if (code >= 48 && code <= 57) {
        return showError('name', 'Name should not contain numbers.');
      }
    }

    return showSuccess('name');
  }

  // ---- VALIDATION 2: Email ----
  // Rules: not empty, must contain @, must have text before and after @, domain must have a dot
  function validateEmail() {
    const val = (document.getElementById('email') || {}).value || '';
    const trimmed = val.trim();

    if (trimmed.length === 0) {
      return showError('email', 'Email address is required.');
    }

    // Find @ symbol without regex
    const atIndex = trimmed.indexOf('@');
    if (atIndex === -1) {
      return showError('email', 'Email must contain an @ symbol.');
    }
    if (atIndex === 0) {
      return showError('email', 'Email must have text before the @ symbol.');
    }

    const domain = trimmed.slice(atIndex + 1);
    if (domain.length === 0) {
      return showError('email', 'Email must have a domain after the @ symbol.');
    }

    // Check domain has a dot
    const dotIndex = domain.indexOf('.');
    if (dotIndex === -1 || dotIndex === 0 || dotIndex === domain.length - 1) {
      return showError('email', 'Email domain must include a valid extension (e.g. .com).');
    }

    // Check for spaces
    if (trimmed.indexOf(' ') !== -1) {
      return showError('email', 'Email address must not contain spaces.');
    }

    return showSuccess('email');
  }

  // ---- VALIDATION 3: Phone Number ----
  // Rules: not empty, only digits/spaces/+ allowed, min 8 digits, max 15 digits
  function validatePhone() {
    const val = (document.getElementById('phone') || {}).value || '';
    const trimmed = val.trim();

    if (trimmed.length === 0) {
      return showError('phone', 'Phone number is required.');
    }

    // Check allowed characters and count digits
    let digitCount = 0;
    const allowedCodes = [43, 45, 32]; // +, -, space
    for (let i = 0; i < trimmed.length; i++) {
      const code = trimmed.charCodeAt(i);
      const isDigit = code >= 48 && code <= 57;
      const isAllowed = allowedCodes.indexOf(code) !== -1;
      if (!isDigit && !isAllowed) {
        return showError('phone', 'Phone number can only contain digits, spaces, + or -.');
      }
      if (isDigit) digitCount++;
    }

    if (digitCount < 8) {
      return showError('phone', 'Phone number must have at least 8 digits.');
    }
    if (digitCount > 15) {
      return showError('phone', 'Phone number cannot exceed 15 digits.');
    }

    return showSuccess('phone');
  }

  // ---- VALIDATION 4: Topic of Interest ----
  // Rules: at least one topic must be selected
  function validateTopics() {
    const checkboxes = document.querySelectorAll('input[name="topics"]:checked');
    const errorEl = document.getElementById('topics-error');

    if (checkboxes.length === 0) {
      if (errorEl) {
        errorEl.textContent = 'Please select at least one topic of interest.';
        errorEl.classList.add('visible');
      }
      return false;
    }

    if (errorEl) errorEl.classList.remove('visible');
    return true;
  }

  // ---- VALIDATION 5: Update Preferences / Frequency ----
  // Rules: a frequency option must be selected
  function validateFrequency() {
    const selected = document.querySelector('input[name="frequency"]:checked');
    const errorEl = document.getElementById('frequency-error');

    if (!selected) {
      if (errorEl) {
        errorEl.textContent = 'Please choose how often you would like to receive updates.';
        errorEl.classList.add('visible');
      }
      return false;
    }

    if (errorEl) errorEl.classList.remove('visible');
    return true;
  }

  // ---- REAL-TIME VALIDATION (on blur) ----
  ['name', 'email', 'phone'].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('blur', function() {
        if (id === 'name') validateName();
        if (id === 'email') validateEmail();
        if (id === 'phone') validatePhone();
      });

      el.addEventListener('input', function() {
        clearField(id);
      });
    }
  });

  // ---- FORM SUBMIT ----
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const v1 = validateName();
    const v2 = validateEmail();
    const v3 = validatePhone();
    const v4 = validateTopics();
    const v5 = validateFrequency();

    if (v1 && v2 && v3 && v4 && v5) {
      // All valid — show success
      if (formEl) formEl.style.display = 'none';
      if (successEl) {
        successEl.classList.add('visible');
        successEl.style.display = 'block';
      }
      // Scroll to success
      if (successEl) {
        successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      // Scroll to first error
      const firstError = form.querySelector('.form-control.error, input.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
    }
  });

})();

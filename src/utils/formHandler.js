/**
 * Honest static-site form submission helper.
 * Supports optional Google Apps Script Web App integration via VITE_GOOGLE_APPS_SCRIPT_URL.
 * Never returns a fake success state when no endpoint is configured.
 */

export function validateEnquiryForm(fields, type = 'admission') {
  const errors = {};

  const nameKey = type === 'admission' ? 'studentName' : 'name';
  const nameVal = (fields[nameKey] || '').trim();
  if (nameVal.length < 2) {
    errors[nameKey] = 'Please enter a valid full name (at least 2 characters).';
  }

  const phoneVal = (fields.phone || '').replace(/[\s\-()]/g, '');
  if (!/^\+?\d{10,13}$/.test(phoneVal)) {
    errors.phone = 'Please enter a valid 10-digit mobile or landline number.';
  }

  const emailVal = (fields.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (type === 'admission') {
    if (!(fields.course || '').trim()) {
      errors.course = 'Please select a programme of interest.';
    }
  } else {
    if ((fields.subject || '').trim().length < 3) {
      errors.subject = 'Please enter a brief subject for your message.';
    }
  }

  if ((fields.message || '').trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export function buildMailtoFallback(fields, type = 'admission', recipientEmail = 'mail@sharafcollege.com') {
  const subject =
    type === 'admission'
      ? `Admission Enquiry - ${fields.course || 'Program'} - ${fields.studentName || 'Applicant'}`
      : `Website Enquiry: ${fields.subject || 'General Enquiry'}`;

  const lines =
    type === 'admission'
      ? [
          `Student Name: ${fields.studentName || ''}`,
          `Phone Number: ${fields.phone || ''}`,
          `Email: ${fields.email || ''}`,
          `Course Interested In: ${fields.course || ''}`,
          '',
          'Message:',
          fields.message || '',
        ]
      : [
          `Name: ${fields.name || ''}`,
          `Phone: ${fields.phone || ''}`,
          `Email: ${fields.email || ''}`,
          `Subject: ${fields.subject || ''}`,
          '',
          'Message:',
          fields.message || '',
        ];

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export async function submitFormPayload(fields, type = 'admission') {
  const endpoint = import.meta.env?.VITE_GOOGLE_APPS_SCRIPT_URL?.trim();

  if (!endpoint) {
    return {
      status: 'unconfigured',
      message:
        'Online form submission is not yet connected to a live Google Apps Script endpoint in this static deployment. No enquiry has been transmitted. Please use the direct email or telephone options below to reach the College Office.',
      mailtoUrl: buildMailtoFallback(fields, type),
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        formType: type,
        submittedAt: new Date().toISOString(),
        ...fields,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Submission could not be completed (server returned status ${response.status}). Please email mail@sharafcollege.com or call 0467-2277959.`,
        mailtoUrl: buildMailtoFallback(fields, type),
      };
    }

    let data = null;
    try {
      data = await response.json();
    } catch {
      // Some Google Apps Script endpoints return plain text on 200 OK
    }

    if (data && data.result === 'error') {
      return {
        status: 'error',
        message: data.message || 'The submission service reported an error. Please try emailing the college directly.',
        mailtoUrl: buildMailtoFallback(fields, type),
      };
    }

    return {
      status: 'success',
      message:
        'Your enquiry has been transmitted to the College Office. Our admissions staff will review it and respond during office hours.',
    };
  } catch (err) {
    return {
      status: 'error',
      message:
        err.name === 'AbortError'
          ? 'The request timed out. Please check your connection or contact the college office directly.'
          : 'Unable to reach the enquiry service right now. Please use the direct email or telephone option below.',
      mailtoUrl: buildMailtoFallback(fields, type),
    };
  } finally {
    clearTimeout(timeout);
  }
}

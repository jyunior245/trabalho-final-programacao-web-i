import { FormValidation, ContactForm, LoginForm } from '../types';

// Validação de senha conforme especificado no trabalho
export const validatePassword = (password: string): FormValidation => {
  const minLength = 8;
  const minNumbers = 2;
  const minSpecialChars = 1;
  const minUppercase = 1;
  const minLowercase = 1;

  const hasMinLength = password.length >= minLength;
  const hasMinNumbers = (password.match(/\d/g) || []).length >= minNumbers;
  const hasMinSpecialChars = (password.match(/[!@#$%^&*]/g) || []).length >= minSpecialChars;
  const hasMinUppercase = (password.match(/[A-Z]/g) || []).length >= minUppercase;
  const hasMinLowercase = (password.match(/[a-z]/g) || []).length >= minLowercase;

  const isValid = hasMinLength && hasMinNumbers && hasMinSpecialChars && hasMinUppercase && hasMinLowercase;

  let message = '';
  if (!hasMinLength) message += `Mínimo de ${minLength} caracteres. `;
  if (!hasMinNumbers) message += `Mínimo de ${minNumbers} números. `;
  if (!hasMinSpecialChars) message += `Mínimo de ${minSpecialChars} caractere especial (!@#$%^&*). `;
  if (!hasMinUppercase) message += `Mínimo de ${minUppercase} letra maiúscula. `;
  if (!hasMinLowercase) message += `Mínimo de ${minLowercase} letra minúscula. `;

  return {
    isValid,
    message: message.trim(),
    field: 'password'
  };
};

// Validação de usuário
export const validateUsername = (username: string): FormValidation => {
  if (!username.trim()) {
    return {
      isValid: false,
      message: 'Usuário não pode estar vazio.',
      field: 'username'
    };
  }

  if (username.length > 15) {
    return {
      isValid: false,
      message: 'Usuário deve ter no máximo 15 caracteres.',
      field: 'username'
    };
  }

  return {
    isValid: true,
    message: '',
    field: 'username'
  };
};

// Validação de email
export const validateEmail = (email: string): FormValidation => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email.trim()) {
    return {
      isValid: false,
      message: 'E-mail não pode estar vazio.',
      field: 'email'
    };
  }

  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      message: 'E-mail deve ter um formato válido.',
      field: 'email'
    };
  }

  return {
    isValid: true,
    message: '',
    field: 'email'
  };
};

// Validação completa do formulário de login
export const validateLoginForm = (form: LoginForm): FormValidation[] => {
  const validations: FormValidation[] = [];
  
  validations.push(validateUsername(form.username));
  validations.push(validatePassword(form.password));
  
  return validations;
};

// Validação completa do formulário de contato
export const validateContactForm = (form: ContactForm): FormValidation[] => {
  const validations: FormValidation[] = [];
  
  // Nome
  if (!form.name.trim()) {
    validations.push({
      isValid: false,
      message: 'Nome não pode estar vazio.',
      field: 'name'
    });
  } else {
    validations.push({
      isValid: true,
      message: '',
      field: 'name'
    });
  }
  
  // Email
  validations.push(validateEmail(form.email));
  
  // Assunto
  if (!form.subject.trim()) {
    validations.push({
      isValid: false,
      message: 'Assunto não pode estar vazio.',
      field: 'subject'
    });
  } else {
    validations.push({
      isValid: true,
      message: '',
      field: 'subject'
    });
  }
  
  // Mensagem
  if (form.message.length < 10) {
    validations.push({
      isValid: false,
      message: 'Mensagem deve ter no mínimo 10 caracteres.',
      field: 'message'
    });
  } else {
    validations.push({
      isValid: true,
      message: '',
      field: 'message'
    });
  }
  
  return validations;
};

// Verificar se todos os campos são válidos
export const isFormValid = (validations: FormValidation[]): boolean => {
  return validations.every(validation => validation.isValid);
}; 
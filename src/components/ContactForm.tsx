import React, { useState } from 'react';
import { ContactForm as ContactFormType, FormValidation } from '../types';
import { validateContactForm, isFormValid } from '../utils/validation';
import { formatCharacterCount, isCharacterCountExceeded } from '../utils/ui';
import './ContactForm.css';

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<ContactFormType>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [validations, setValidations] = useState<FormValidation[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (field: keyof ContactFormType, value: string) => {
    const newForm = { ...form, [field]: value };
    setForm(newForm);
    
    // Validar em tempo real
    const newValidations = validateContactForm(newForm);
    setValidations(newValidations);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newValidations = validateContactForm(form);
    setValidations(newValidations);
    
    if (isFormValid(newValidations)) {
      setIsSubmitting(true);
      
      // Simular envio
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitSuccess(true);
      setIsSubmitting(false);
      
      // Resetar formulário após 3 segundos
      setTimeout(() => {
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setValidations([]);
        setSubmitSuccess(false);
      }, 3000);
    }
  };

  const getFieldError = (field: string): string => {
    const validation = validations.find(v => v.field === field);
    return validation && !validation.isValid ? validation.message : '';
  };

  const isFieldValid = (field: string): boolean => {
    const validation = validations.find(v => v.field === field);
    return validation ? validation.isValid : true;
  };

  const messageCount = form.message.length;
  const maxMessageLength = 500;
  const isMessageExceeded = isCharacterCountExceeded(messageCount, maxMessageLength);

  return (
    <div className="contact-form-container">
      <h2>Entre em Contato</h2>
      
      {submitSuccess && (
        <div className="alert alert-success">
          Mensagem enviada com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Nome *</label>
            <input
              type="text"
              id="name"
              value={form.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={!isFieldValid('name') ? 'error' : ''}
              placeholder="Seu nome completo"
            />
            {getFieldError('name') && (
              <span className="error-message">{getFieldError('name')}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail *</label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={!isFieldValid('email') ? 'error' : ''}
              placeholder="seu@email.com"
            />
            {getFieldError('email') && (
              <span className="error-message">{getFieldError('email')}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Telefone (opcional)</label>
            <input
              type="tel"
              id="phone"
              value={form.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="(00) 00000-0000"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Assunto *</label>
            <input
              type="text"
              id="subject"
              value={form.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className={!isFieldValid('subject') ? 'error' : ''}
              placeholder="Assunto da mensagem"
            />
            {getFieldError('subject') && (
              <span className="error-message">{getFieldError('subject')}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">Mensagem *</label>
          <textarea
            id="message"
            value={form.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            className={!isFieldValid('message') ? 'error' : ''}
            placeholder="Digite sua mensagem aqui..."
            rows={5}
          />
          <div className="character-count">
            <span className={isMessageExceeded ? 'exceeded' : ''}>
              {formatCharacterCount(messageCount, maxMessageLength)}
            </span>
          </div>
          {getFieldError('message') && (
            <span className="error-message">{getFieldError('message')}</span>
          )}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary submit-btn"
          disabled={isSubmitting || !isFormValid(validations)}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm; 
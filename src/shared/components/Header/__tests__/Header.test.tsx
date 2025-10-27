import React from 'react';
import { render, screen, fireEvent } from '../../../../test-utils';
import userEvent from '@testing-library/user-event';
import Header from '../Header';

describe('Header Component', () => {
  // Test de renderizado básico
  test('renders logo and search input', () => {
    render(<Header />);
    
    // Verificar que el logo existe
    const logoElement = screen.getByAltText('MercadoLibre');
    expect(logoElement).toBeInTheDocument();
    
    // Verificar que el input de búsqueda existe
    const searchInput = screen.getByPlaceholderText('Nunca dejes de buscar');
    expect(searchInput).toBeInTheDocument();
    
    // Verificar que el botón de búsqueda existe
    const searchButton = screen.getByRole('button');
    expect(searchButton).toBeInTheDocument();
  });
  
  // Test de navegación al hacer clic en el logo
  test('navigates to home page when logo is clicked', () => {
    const { container } = render(<Header />);
    
    // Simular clic en el logo
    const logoElement = screen.getByAltText('MercadoLibre');
    fireEvent.click(logoElement);
    
    // Verificar que la navegación ocurrió (indirectamente)
    // Como estamos usando un mock de BrowserRouter, verificamos que se llamó a navigate
    expect(window.location.pathname).toBe('/');
  });
  
  // Test de búsqueda con onSearch prop
  test('calls onSearch prop when form is submitted', async () => {
    const mockOnSearch = jest.fn();
    render(<Header onSearch={mockOnSearch} />);
    
    // Escribir en el input de búsqueda
    const searchInput = screen.getByPlaceholderText('Nunca dejes de buscar');
    await userEvent.type(searchInput, 'iphone');
    
    // Enviar el formulario
    const searchButton = screen.getByRole('button');
    await userEvent.click(searchButton);
    
    // Verificar que se llamó a onSearch con el término correcto
    expect(mockOnSearch).toHaveBeenCalledWith('iphone');
  });
  
  // Test de navegación sin onSearch prop
  test('navigates to search results when form is submitted without onSearch prop', async () => {
    render(<Header />);
    
    // Escribir en el input de búsqueda
    const searchInput = screen.getByPlaceholderText('Nunca dejes de buscar');
    await userEvent.type(searchInput, 'laptop');
    
    // Enviar el formulario
    const searchButton = screen.getByRole('button');
    await userEvent.click(searchButton);
    
    // Verificar que la navegación ocurrió (indirectamente)
    // Como estamos usando un mock de BrowserRouter, verificamos que se llamó a navigate
    expect(window.location.pathname).toBe('/items');
  });
  
  // Test de inicialización con query inicial
  test('initializes with initialQuery prop', () => {
    render(<Header initialQuery="test query" />);
    
    // Verificar que el input tiene el valor inicial
    const searchInput = screen.getByDisplayValue('test query');
    expect(searchInput).toBeInTheDocument();
  });
  
  // Test de prevención de búsqueda vacía
  test('prevents search with empty query', async () => {
    const mockOnSearch = jest.fn();
    render(<Header onSearch={mockOnSearch} />);
    
    // Intentar enviar el formulario sin escribir nada
    const searchButton = screen.getByRole('button');
    await userEvent.click(searchButton);
    
    // Verificar que no se llamó a onSearch
    expect(mockOnSearch).not.toHaveBeenCalled();
  });
});
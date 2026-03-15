# Investigación: Gestión de Estados en React.js

## Tabla de Contenidos
1. [¿Qué es un State en React.js?](#qué-es-un-state-en-reactjs)
2. [Manejador de Estados](#manejador-de-estados)
3. [Redux](#redux)
4. [Zustand](#zustand)

---

## ¿Qué es un State en React.js?

### Definición
Un **state** (estado) en React es un objeto que contiene datos que pueden cambiar durante el ciclo de vida de un componente. Cuando el estado cambia, React re-renderiza el componente para reflejar los cambios en la interfaz.

### Características Principales
- **Dinámico**: El estado puede cambiar en cualquier momento
- **Local**: Cada componente tiene su propio estado independiente
- **Reactivo**: Los cambios disparan re-renders automáticos
- **Inmutable**: No se modifica directamente, se reemplaza

### Ejemplo Básico - useState Hook

```jsx
import React, { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={incrementar}>Incrementar</button>
    </div>
  );
}

export default Contador;
```

**Explicación:**
- `useState(0)` inicializa el estado con valor 0
- `contador` es la variable del estado
- `setContador` es la función para actualizar el estado
- Cada vez que se llama a `setContador`, React re-renderiza el componente

### Ejemplo con Objeto de Estado

```jsx
import React, { useState } from 'react';

function FormularioUsuario() {
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: '',
    edad: 0
  });

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setUsuario({
      ...usuario,
      [name]: value
    });
  };

  return (
    <form>
      <input
        type="text"
        name="nombre"
        value={usuario.nombre}
        onChange={manejarCambio}
        placeholder="Nombre"
      />
      <input
        type="email"
        name="email"
        value={usuario.email}
        onChange={manejarCambio}
        placeholder="Email"
      />
      <p>Usuario: {usuario.nombre} - {usuario.email}</p>
    </form>
  );
}

export default FormularioUsuario;
```

---

## Manejador de Estados

### Definición
Un **manejador de estados** es una solución centralizada para gestionar el estado de la aplicación a nivel global, permitiendo que múltiples componentes accedan y modifiquen el mismo estado sin necesidad de pasar props a través de muchos niveles.

### Problemas que Resuelve
- **Prop Drilling**: Pasar props a través de muchos componentes intermediarios
- **Duplicación de Estado**: Mantener el mismo estado en múltiples componentes
- **Sincronización**: Mantener múltiples estados sincronizados

### Contexto API - Manejador Básico de React

```jsx
import React, { createContext, useState } from 'react';

// Crear el contexto
const TemaContext = createContext();

// Proveedor del contexto
export function TemaProvider({ children }) {
  const [tema, setTema] = useState('claro');

  const cambiarTema = () => {
    setTema(tema === 'claro' ? 'oscuro' : 'claro');
  };

  return (
    <TemaContext.Provider value={{ tema, cambiarTema }}>
      {children}
    </TemaContext.Provider>
  );
}

export default TemaContext;
```

### Uso en Componentes

```jsx
import React, { useContext } from 'react';
import TemaContext from './TemaContext';

function ComponenteConTema() {
  const { tema, cambiarTema } = useContext(TemaContext);

  return (
    <div style={{
      background: tema === 'claro' ? '#fff' : '#333',
      color: tema === 'claro' ? '#000' : '#fff',
      padding: '20px'
    }}>
      <p>Tema actual: {tema}</p>
      <button onClick={cambiarTema}>Cambiar Tema</button>
    </div>
  );
}

export default ComponenteConTema;
```

### Ventajas de un Manejador de Estados
- Acceso global sin prop drilling
- Fácil sincronización entre componentes
- Código más limpio y mantenible
- Separación de lógica

---

## Redux

### ¿Qué es Redux?

Redux es una librería de gestión de estado predecible para aplicaciones JavaScript. Implementa el patrón **Flux** y proporciona una forma centralizada de manejar el estado de la aplicación.

### Conceptos Clave

1. **Store**: Contenedor único del estado de la aplicación
2. **Actions**: Objetos que describen qué sucedió
3. **Reducers**: Funciones puras que definen cómo cambia el estado
4. **Dispatch**: Función para enviar acciones al store

### Ejemplo Básico de Redux

```jsx
import { createStore } from 'redux';

// Estado inicial
const estadoInicial = {
  contador: 0,
  usuario: null
};

// Reducer - función pura que define cómo cambiar el estado
function miReducer(estado = estadoInicial, accion) {
  switch(accion.type) {
    case 'INCREMENTAR':
      return {
        ...estado,
        contador: estado.contador + 1
      };
    case 'DECREMENTAR':
      return {
        ...estado,
        contador: estado.contador - 1
      };
    case 'ESTABLECER_USUARIO':
      return {
        ...estado,
        usuario: accion.payload
      };
    default:
      return estado;
  }
}

// Crear el store
const store = createStore(miReducer);

export default store;
```

### Uso en Componentes React

```jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function ContadorRedux() {
  // useSelector obtiene datos del store
  const contador = useSelector(estado => estado.contador);
  
  // useDispatch envía acciones
  const dispatch = useDispatch();

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={() => dispatch({ type: 'INCREMENTAR' })}>
        Incrementar
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENTAR' })}>
        Decrementar
      </button>
    </div>
  );
}

export default ContadorRedux;
```

### Actions Organizadas

```jsx
// actions.js
export const incrementar = () => ({
  type: 'INCREMENTAR'
});

export const decrementar = () => ({
  type: 'DECREMENTAR'
});

export const establecerUsuario = (usuario) => ({
  type: 'ESTABLECER_USUARIO',
  payload: usuario
});

// En el componente
import { incrementar, decrementar } from './actions';

function ContadorMejorado() {
  const contador = useSelector(estado => estado.contador);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={() => dispatch(incrementar())}>
        Incrementar
      </button>
      <button onClick={() => dispatch(decrementar())}>
        Decrementar
      </button>
    </div>
  );
}
```

### Ventajas de Redux
- Estado predecible y centralizado
- Fácil debugging y time-travel
- Escalable para aplicaciones grandes
- Comunidad amplia y muchas herramientas

### Desventajas de Redux
- Código boilerplate (mucho código repetitivo)
- Curva de aprendizaje pronunciada
- Puede ser excesivo para aplicaciones pequeñas

---

## Zustand

### ¿Qué es Zustand?

Zustand es una librería ligera de gestión de estado que proporciona una API simple y minimalista. Es más moderno que Redux y requiere menos boilerplate.

### Instalación

```bash
npm install zustand
```

### Ejemplo Básico de Zustand

```javascript
import { create } from 'zustand';

// Crear un store
const useTienda = create((set) => ({
  contador: 0,
  usuario: null,
  
  // Acciones
  incrementar: () => set((estado) => ({ contador: estado.contador + 1 })),
  decrementar: () => set((estado) => ({ contador: estado.contador - 1 })),
  establecerUsuario: (usuario) => set({ usuario }),
  resetear: () => set({ contador: 0, usuario: null })
}));

export default useTienda;
```

### Uso en Componentes React

```jsx
import React from 'react';
import useTienda from './tienda';

function ContadorZustand() {
  // Desestructuración del store
  const contador = useTienda((estado) => estado.contador);
  const incrementar = useTienda((estado) => estado.incrementar);
  const decrementar = useTienda((estado) => estado.decrementar);

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={decrementar}>Decrementar</button>
    </div>
  );
}

export default ContadorZustand;
```

### Alternativa con useShallow

```jsx
import { useShallow } from 'zustand/react/shallow';

function UsuarioInfo() {
  // Obtener múltiples valores
  const { usuario, establecerUsuario } = useTienda(
    useShallow((estado) => ({
      usuario: estado.usuario,
      establecerUsuario: estado.establecerUsuario
    }))
  );

  return (
    <div>
      <p>Usuario: {usuario?.nombre || 'No asignado'}</p>
      <button 
        onClick={() => establecerUsuario({ nombre: 'Gianfranco', rol: 'Dev' })}
      >
        Asignar Usuario
      </button>
    </div>
  );
}
```

### Ejemplo Avanzado - Store Complejo

```javascript
import { create } from 'zustand';

const useTiendaAvanzada = create((set, get) => ({
  // Estado
  productos: [],
  carrito: [],
  total: 0,

  // Acciones
  agregarProducto: (producto) => 
    set((estado) => ({
      productos: [...estado.productos, producto]
    })),

  agregarAlCarrito: (producto) => 
    set((estado) => ({
      carrito: [...estado.carrito, producto],
      total: estado.total + producto.precio
    })),

  limpiarCarrito: () => 
    set({
      carrito: [],
      total: 0
    }),

  // Acción que usa get para acceder al estado actual
  aplicarDescuento: (porcentaje) => 
    set((estado) => ({
      total: estado.total * (1 - porcentaje / 100)
    })),

  // Getter para obtener cantidad de items
  obtenerCantidadItems: () => {
    const { carrito } = get();
    return carrito.length;
  }
}));

export default useTiendaAvanzada;
```

### Ventajas de Zustand
- API simple y minimalista
- Poco boilerplate
- Sin necesidad de providers (aunque es opcional)
- Bundle size pequeño
- Fácil migración desde otras librerías
- Muy flexible

### Desventajas de Zustand
- Comunidad más pequeña que Redux
- Menos herramientas de debugging
- Menos ejemplos disponibles

---

## Comparativa

| Característica | useState | Context API | Redux | Zustand |
|---|---|---|---|---|
| **Complejidad** | Muy baja | Baja | Alta | Muy baja |
| **Boilerplate** | Mínimo | Bajo | Alto | Mínimo |
| **Escalabilidad** | Baja | Media | Alta | Alta |
| **Performance** | Bueno | Puede mejorar | Excelente | Excelente |
| **Curva Aprendizaje** | Muy fácil | Fácil | Difícil | Muy fácil |
| **Ideal Para** | Componentes simples | Contextos globales | Apps grandes | Apps medianas-grandes |

---

## Conclusión

- **useState**: Perfecto para estado local de componentes simples
- **Context API**: Buena opción para estados globales simples sin complejidad
- **Redux**: Necesario para aplicaciones empresariales grandes con lógica compleja
- **Zustand**: Excelente alternativa moderna y ligera para la mayoría de casos

La elección depende de la complejidad y tamaño de la aplicación. Para proyectos pequeños-medianos, Zustand es una excelente opción. Para grandes aplicaciones, Redux sigue siendo robusto.

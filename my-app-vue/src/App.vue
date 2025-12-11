<!-- 
  POST FORMULARIO CREACIÓN

<script setup>
  import axios from 'axios';
  import { ref, reactive, onMounted } from 'vue';

  const form = reactive({
      color: "",
      image: "",
      quantity: 0,
      brand: "",
      product: "",
      details: ""
    });

  const createProduct = async () => {
    try{
      const response = await axios.post('http://localhost:3000/products/store', form);
      console.log("Datos introducidos correctamente.");
    }catch(error){
      console.log("Error al crear el producto", error);
    }
  }
</script>

<template>
  <form @submit.prevent="createProduct">
      <label for="color">Color:</label><br><br>
      <input type="text" name="color" id="color" v-model="form.color"><br><br>

      <label for="image">Image:</label><br><br>
      <input type="text" name="imege" id="imege" v-model="form.image"><br><br>

      <label for="quantity">Quantity:</label><br><br>
      <input type="number" name="quantity" id="quantity" v-model.number="form.quantity"><br><br>

      <label for="brand">Brand:</label><br><br>
      <input type="text" name="brand" id="brand" v-model="form.brand"><br><br>

      <label for="product">Product:</label><br><br>
      <input type="text" name="product" id="product" v-model="form.product"><br><br>

      <label for="details">Details:</label><br><br>
      <input type="text" name="details" id="details" v-model="form.details"><br><br>

      <button type="submit">Enviar</button>
  </form>
</template> -->













<!-- PUT FORMULARIO: si tengo que cambiar algo son las urls y los datos del formulario-->

<!-- <script>
import axios from 'axios';

const getProductIdFromUrl = () => {
    const path = window.location.pathname; 
    const segments = path.split('/');
    let id = segments.filter(s => s).pop();
    return (id && !isNaN(id)) ? Number(id) : null;
};

const PRODUCT_ID = getProductIdFromUrl();
const API_URL_EDIT = PRODUCT_ID ? `http://localhost:3000/products/edit/${PRODUCT_ID}` : null;
const API_URL_UPDATE = PRODUCT_ID ? `http://localhost:3000/products/update/${PRODUCT_ID}` : null;

export default {
    data() {
        return {
            form: {
                color: '',
                image: '',
                quantity: 0,
                brand: '',
                product: '',
                details: ''
            },
            id: PRODUCT_ID,
            loading: true, 
            isUpdating: false,
            message: '',
            isError: false,
        };
    },
    
    mounted() {
        this.obtenerProducto();
    },
    
    methods: {
        async obtenerProducto() {
            if (!API_URL_EDIT) {
                this.loading = false;
                this.isError = true;
                this.message = "ERROR: ID no válido. No se puede cargar el producto.";
                return;
            }

            this.loading = true;
            this.isError = false;
            
            try {
                
                const response = await axios.get(API_URL_EDIT);
                Object.assign(this.form, response.data); 
                this.message = `Datos del producto ID ${this.id} cargados.`;
                
            } catch (error) {
                console.error("Error al obtener el producto:", error);
                this.isError = true;
                this.message = `Error (GET): Producto ID ${this.id} no encontrado.`;
            } finally {
                this.loading = false;
            }
        },

        async editProduct() {
            if (this.isUpdating || !API_URL_UPDATE) return;

            this.isUpdating = true;
            this.isError = false;
            this.message = '';

            try {
                await axios.put(API_URL_UPDATE, this.form); 

                this.isError = false;
                this.message = `¡Producto ID ${this.id} actualizado correctamente!`;
                
            } catch (error) {
                console.error("Error al actualizar (PUT):", error);
                this.isError = true;
                const errorMsg = error.response?.data?.message || 'Fallo desconocido al actualizar.';
                this.message = `Fallo al actualizar: ${errorMsg}`;
                
            } finally {
                this.isUpdating = false;
            }
        },
    }
}
</script>

<template>
  <form @submit.prevent="editProduct">
      <label for="color">Color:</label><br><br>
      <input type="text" name="color" id="color" v-model="form.color"><br><br>

      <label for="image">Image:</label><br><br>
      <input type="text" name="imege" id="imege" v-model="form.image"><br><br>

      <label for="quantity">Quantity:</label><br><br>
      <input type="number" name="quantity" id="quantity" v-model.number="form.quantity"><br><br>

      <label for="brand">Brand:</label><br><br>
      <input type="text" name="brand" id="brand" v-model="form.brand"><br><br>

      <label for="product">Product:</label><br><br>
      <input type="text" name="product" id="product" v-model="form.product"><br><br>

      <label for="details">Details:</label><br><br>
      <input type="text" name="details" id="details" v-model="form.details"><br><br>

      <button type="submit">Enviar</button>
  </form>
</template> -->












<!-- GET TODOS LOS PRODUCTOS -->
<!-- 
<script setup>
import axios from 'axios';
import { ref, reactive, onMounted } from 'vue';

const productos = ref([]);

const mostrarProductos = async () => {
    try{
      const response = await axios.get('http://localhost:3000/products/');
      productos.value = response.data;
      console.log("Datos introducidos correctamente.");
    }catch(error){
      console.log("Error al crear el producto", error);
    }
  }

onMounted(mostrarProductos);
</script>

<template>
  <h1>Lista de productos</h1>
  <ul>
    <li v-for="producto in productos">
      <p>{{producto.color}} - {{producto.image}} - {{producto.quantity}} - {{producto.brand}} - 
        {{producto.product}} - {{producto.details}}
      </p>
    </li>
  </ul>
</template> -->












<!-- GET PARA UN SOLO (ID) -->

<!-- <script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';

const getProductIdFromUrl = () => {
    const path = window.location.pathname; 
    const segments = path.split('/');
    let id = segments.filter(s => s).pop();
    
    return (id && !isNaN(id)) ? Number(id) : null;
};

const id = getProductIdFromUrl();
const API_URL = id ? `http://localhost:3000/products/show/${id}` : null;

const product = ref({}); 

const loading = ref(true);
const error = ref(null);

const fetchProduct = async () => {
    if (!API_URL) {
        loading.value = false;
        error.value = "Error: ID no encontrado en la URL. No se puede buscar el producto.";
        return;
    }

    loading.value = true;
    error.value = null;

    try {
        const response = await axios.get(API_URL);
        
        product.value = response.data;
        
        if (!product.value) {
            error.value = `Producto ID ${id} no encontrado en el servidor.`;
        }

    } catch (err) {
        console.error("Error en la petición GET:", err);
        error.value = `Fallo al cargar el producto. Código: ${err.response?.status || 'Desconocido'}.`;
    } finally {
        loading.value = false;
    }
};

onMounted(fetchProduct);
</script> 

<template>
  <div class="product-show-container">
    <h2>Detalle del Producto ID: {{ id || 'No Encontrado' }}</h2>
    
    <p v-if="loading" class="info">Cargando datos...</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <div v-else class="product-details">
      <h3>{{ product.product }}</h3>
      <p><strong>Color:</strong> {{ product.color }}</p>
      <p><strong>Marca:</strong> {{ product.brand }}</p>
      <p><strong>Cantidad:</strong> {{ product.quantity }}</p>
      <p><strong>Detalles:</strong> {{ product.details }}</p>
      <p v-if="product.image">
        <img :src="product.image" alt="Imagen del producto" style="max-width: 200px;">
      </p>
    </div>
  </div>
</template> -->












<!-- DELETE PARA ELIMINAR UN PRODUCTO CON UN ID -->
<!-- <script>
import axios from 'axios';

const getProductIdFromUrl = () => {
    const path = window.location.pathname; 
    const segments = path.split('/');
    let id = segments.filter(s => s).pop();
    return (id && !isNaN(id)) ? Number(id) : null;
};

const PRODUCT_ID = getProductIdFromUrl();
const API_URL_DELETE = PRODUCT_ID ? `http://localhost:3000/products/delete/${PRODUCT_ID}` : null;

export default {
    data() {
        return {
            id: PRODUCT_ID,
            isDeleting: false,
            deleteMessage: '',
            deleteError: false,
        };
    },
    
    methods: {
        confirmAndDeleteProduct() {
            if (!this.id) {
                this.deleteError = true;
                this.deleteMessage = "Error: ID de producto no encontrado. (Revisa la URL)";
                return;
            }

            if (confirm(`¿Estás seguro de que quieres ELIMINAR el producto ID ${this.id}? Esta acción es irreversible.`)) {
                this.deleteProduct();
            }
        },

        async deleteProduct() {
            if (this.isDeleting || !API_URL_DELETE) return;

            this.isDeleting = true;
            this.deleteError = false;
            this.deleteMessage = '';

            try {
                await axios.delete(API_URL_DELETE); 
                
                this.deleteError = false;
                this.deleteMessage = `Producto ID ${this.id} ELIMINADO correctamente.`;
                
                this.id = null; 

            } catch (error) {
                console.error("Error al eliminar (DELETE):", error);
                this.deleteError = true;
                this.deleteMessage = `Fallo al eliminar: ${error.response?.data?.message || 'Error de conexión.'}`;
            } finally {
                this.isDeleting = false;
            }
        }
    }
}
</script>

<template>
  <div class="product-delete-container">
    <h2>Eliminar Producto</h2>
    <p>ID a eliminar: <strong>{{ id || 'N/A' }}</strong></p>

    <p v-if="deleteMessage" :class="{ 'error-msg': deleteError, 'success-msg': !deleteError }">
      {{ deleteMessage }}
    </p>

    <button 
      @click="confirmAndDeleteProduct" 
      :disabled="isDeleting || !id" 
      class="delete-button"
    >
      {{ isDeleting ? 'Eliminando...' : 'Eliminar Producto (DELETE)' }}
    </button>
  </div>
</template> -->
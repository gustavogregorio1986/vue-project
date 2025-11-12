import { createRouter, createWebHistory } from 'vue-router';

import PessoaList from '../components/views/PessoaForm.vue';
import ProdutoList from '../components/views/PessoaList.vue';

const routes = [
  { path: '/pessoas', component: PessoaList },
  { path: '/produtos', component: ProdutoList },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
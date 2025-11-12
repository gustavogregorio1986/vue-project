<script setup>
import { ref, onMounted } from 'vue';
import { createPessoa, getPessoas } from '../../services/pessoaService';
import { createProduto } from '../../services/produtoService';

const nomePessoa = ref('');
const emailPessoa = ref('');
const nomeProduto = ref('');
const precoProduto = ref('');
const pessoaId = ref('');
const pessoas = ref([]);

const carregarPessoas = async () => {
  const res = await getPessoas();
  pessoas.value = res.data;
};

const salvarPessoa = async () => {
  await createPessoa({ nome: nomePessoa.value, email: emailPessoa.value });
  nomePessoa.value = '';
  emailPessoa.value = '';
  await carregarPessoas(); // atualiza lista para o select do produto
};

const salvarProduto = async () => {
  await createProduto({
    nome: nomeProduto.value,
    preco: parseFloat(precoProduto.value),
    pessoaId: parseInt(pessoaId.value),
  });
  nomeProduto.value = '';
  precoProduto.value = '';
  pessoaId.value = '';
};

onMounted(carregarPessoas);
</script>

<template>
  <div>
    <h2>Cadastro de Pessoa</h2>
    <form @submit.prevent="salvarPessoa">
      <input v-model="nomePessoa" placeholder="Nome" />
      <input v-model="emailPessoa" placeholder="Email" />
      <button type="submit">Salvar Pessoa</button>
    </form>

    <h2>Cadastro de Produto</h2>
    <form @submit.prevent="salvarProduto">
      <input v-model="nomeProduto" placeholder="Nome do Produto" />
      <input v-model="precoProduto" placeholder="Preço" type="number" />
      <select v-model="pessoaId">
        <option disabled value="">Selecione uma Pessoa</option>
        <option v-for="p in pessoas" :key="p.id" :value="p.id">{{ p.nome }}</option>
      </select>
      <button type="submit">Salvar Produto</button>
    </form>
  </div>
</template>
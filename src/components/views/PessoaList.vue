<script setup>
import { ref, onMounted } from 'vue';
import { getPessoas, createPessoa } from '../../services/pessoaService';
import { createProduto } from '../../services/produtoService';

const pessoas = ref([]);
const produtos = ref([]);

const nomePessoa = ref('');
const emailPessoa = ref('');

const nomeProduto = ref('');
const precoProduto = ref('');
const pessoaId = ref('');

const carregarDados = async () => {
  const resPessoas = await getPessoas();
  const resProdutos = await getProdutos();
  pessoas.value = resPessoas.data;
  produtos.value = resProdutos.data;
};

const salvarPessoa = async () => {
  await createPessoa({ nome: nomePessoa.value, email: emailPessoa.value });
  nomePessoa.value = '';
  emailPessoa.value = '';
  carregarDados();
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
  carregarDados();
};

onMounted(carregarDados);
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
        <option v-for="p in pessoas" :key="p.id" :value="p.id">
          {{ p.nome }}
        </option>
      </select>
      <button type="submit">Salvar Produto</button>
    </form>

    <h2>Lista de Pessoas</h2>
    <ul>
      <li v-for="p in pessoas" :key="p.id">
        {{ p.nome }} - {{ p.email }}
      </li>
    </ul>

    <h2>Lista de Produtos</h2>
    <ul>
      <li v-for="prod in produtos" :key="prod.id">
        {{ prod.nome }} - R$ {{ prod.preco }} (Pessoa: {{ prod.pessoa?.nome }})
      </li>
    </ul>
  </div>
</template>
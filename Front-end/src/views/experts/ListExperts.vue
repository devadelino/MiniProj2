<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Experts"
        subtitle="Consultar e gerir os especialistas científicos das espécies e famílias de animais."
      />

      <div class="management-list-heading">
        <h2>Lista de especialistas</h2>
        <div class="management-search-tools">
          <b-form-input
            v-model.trim="searchText"
            class="management-search"
            placeholder="Pesquisar..."
          />
          <b-button :to="{ name: 'addExpert' }" class="management-btn-primary">
            ADICIONAR
          </b-button>
        </div>
      </div>

      <div class="management-table-wrap">
        <table class="management-table">
          <thead>
            <tr>
              <th>NOME</th>
              <th>INSTITUIÇÃO</th>
              <th>ESPÉCIE OU FAMÍLIA</th>
              <th>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="expert in filteredExperts" :key="expert._id">
              <td>{{ expert.name }}</td>
              <td>{{ expert.institution || '—' }}</td>
              <td>{{ expert.speciesOrFamily || '—' }}</td>
              <td>
                <div class="management-actions">
                  <b-button
                    :to="{ name: 'viewExpert', params: { expertId: expert._id } }"
                    class="management-btn-light"
                  >VER</b-button>
                  <b-button
                    :to="{ name: 'editExpert', params: { expertId: expert._id } }"
                    class="management-btn-light"
                  >EDITAR</b-button>
                  <b-button
                    class="management-btn-danger"
                    @click="removeExpert(expert._id)"
                  >REMOVER</b-button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredExperts.length === 0">
              <td colspan="4" class="text-center text-muted">
                {{ searchText ? 'Não foram encontrados especialistas.' : 'Ainda não existem especialistas registados.' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script>
import { mapGetters } from "vuex";
import ManagementPageTitle from "@/components/ManagementPageTitle.vue";
import {
  FETCH_EXPERTS,
  REMOVE_EXPERT
} from "@/store/experts/expert.constants";

export default {
  name: "ListExperts",
  components: { ManagementPageTitle },
  data() {
    return {
      searchText: ""
    };
  },
  computed: {
    ...mapGetters("expert", ["getExperts", "getMessage"]),
    filteredExperts() {
      const experts = Array.isArray(this.getExperts) ? this.getExperts : [];
      const search = this.searchText.toLocaleLowerCase("pt-PT");

      return experts.filter(expert => {
        const text = [
          expert.name,
          expert.email,
          expert.institution,
          expert.specialty,
          expert.speciesOrFamily,
          expert.biography,
          this.animalNames(expert.animals)
        ].join(" ").toLocaleLowerCase("pt-PT");

        return text.includes(search);
      });
    }
  },
  methods: {
    async fetchExperts() {
      try {
        await this.$store.dispatch(`expert/${FETCH_EXPERTS}`);
      } catch (error) {
        this.$alert(error.message, "Erro ao obter especialistas", "error");
      }
    },
    animalNames(animals) {
      if (!Array.isArray(animals)) return "";
      return animals
        .map(animal => (animal && typeof animal === "object" ? animal.name : ""))
        .filter(Boolean)
        .join(", ");
    },
    removeExpert(id) {
      this.$confirm(
        "Se sim, clique em OK",
        "Deseja mesmo remover este especialista?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(async () => {
        try {
          await this.$store.dispatch(`expert/${REMOVE_EXPERT}`, id);
          this.$alert(this.getMessage, "Especialista removido!", "success");
          await this.fetchExperts();
        } catch (error) {
          this.$alert(error.message, "Erro", "error");
        }
      }, () => {
        this.$alert("Remoção cancelada!", "Informação", "info");
      });
    }
  },
  created() {
    this.fetchExperts();
  }
};
</script>
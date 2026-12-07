<template>
  <section class="management-page">
    <div class="management-content">
      <ManagementPageTitle
        title="Gestão de Sponsors"
        subtitle="Consultar e gerir os patrocinadores associados aos animais."
      />

      <div class="management-list-heading">
        <h2>Lista de patrocinadores</h2>
        <div class="management-search-tools">
          <b-form-input
            v-model.trim="searchText"
            class="management-search"
            placeholder="Pesquisar..."
          />
          <b-button :to="{ name: 'addSponsor' }" class="management-btn-primary">
            ADICIONAR
          </b-button>
        </div>
      </div>

      <div class="management-table-wrap">
        <table class="management-table">
          <thead>
            <tr>
              <th>NOME</th>
              <th>EMAIL</th>
              <th>ANIMAIS ASSOCIADOS</th>
              <th>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sponsor in filteredSponsors" :key="sponsor._id">
              <td>{{ sponsor.name }}</td>
              <td>{{ sponsor.email || '—' }}</td>
              <td>{{ animalNames(sponsor.animals) || '—' }}</td>
              <td>
                <div class="management-actions">
                  <b-button
                    :to="{ name: 'viewSponsor', params: { sponsorId: sponsor._id } }"
                    class="management-btn-light"
                  >VER</b-button>
                  <b-button
                    :to="{ name: 'editSponsor', params: { sponsorId: sponsor._id } }"
                    class="management-btn-light"
                  >EDITAR</b-button>
                  <b-button
                    class="management-btn-danger"
                    @click="removeSponsor(sponsor._id)"
                  >REMOVER</b-button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredSponsors.length === 0">
              <td colspan="4" class="text-center text-muted">
                {{ searchText ? 'Não foram encontrados patrocinadores.' : 'Ainda não existem patrocinadores registados.' }}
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
  FETCH_SPONSORS,
  REMOVE_SPONSOR
} from "@/store/sponsors/sponsor.constants";

export default {
  name: "ListSponsors",
  components: { ManagementPageTitle },
  data() {
    return {
      searchText: ""
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsors", "getMessage"]),
    filteredSponsors() {
      const sponsors = Array.isArray(this.getSponsors) ? this.getSponsors : [];
      const search = this.searchText.toLocaleLowerCase("pt-PT");

      return sponsors.filter(sponsor => {
        const text = [
          sponsor.name,
          sponsor.email,
          sponsor.website,
          sponsor.description,
          this.animalNames(sponsor.animals)
        ].join(" ").toLocaleLowerCase("pt-PT");

        return text.includes(search);
      });
    }
  },
  methods: {
    async fetchSponsors() {
      try {
        await this.$store.dispatch(`sponsor/${FETCH_SPONSORS}`);
      } catch (error) {
        this.$alert(error.message, "Erro ao obter patrocinadores", "error");
      }
    },
    animalNames(animals) {
      if (!Array.isArray(animals)) return "";
      return animals
        .map(animal => (animal && typeof animal === "object" ? animal.name : ""))
        .filter(Boolean)
        .join(", ");
    },
    removeSponsor(id) {
      this.$confirm(
        "Se sim, clique em OK",
        "Deseja mesmo remover este patrocinador?",
        "warning",
        { confirmButtonText: "OK", cancelButtonText: "Cancelar" }
      ).then(async () => {
        try {
          await this.$store.dispatch(`sponsor/${REMOVE_SPONSOR}`, id);
          this.$alert(this.getMessage, "Patrocinador removido!", "success");
          await this.fetchSponsors();
        } catch (error) {
          this.$alert(error.message, "Erro", "error");
        }
      }, () => {
        this.$alert("Remoção cancelada!", "Informação", "info");
      });
    }
  },
  created() {
    this.fetchSponsors();
  }
};
</script>

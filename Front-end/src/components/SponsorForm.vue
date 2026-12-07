<template>
  <b-card class="management-form-card">
    <b-form @submit.prevent="submit">
      <b-row>
        <b-col md="6">
          <b-form-group label="Nome *" label-for="sponsor-name">
            <b-form-input
              id="sponsor-name"
              v-model.trim="form.name"
              required
              maxlength="120"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Email" label-for="sponsor-email">
            <b-form-input
              id="sponsor-email"
              v-model.trim="form.email"
              type="email"
              required
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Website" label-for="sponsor-website">
            <b-form-input
              id="sponsor-website"
              v-model.trim="form.website"
              type="url"
              placeholder="https://..."
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Logótipo (URL)" label-for="sponsor-logo">
            <b-form-input
              id="sponsor-logo"
              v-model.trim="form.logo"
              type="url"
              placeholder="https://..."
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group
            label="Animais associados (opcional)"
            description="Pode selecionar mais do que um animal."
          >
            <div v-if="animals.length" class="management-animal-options">
              <b-form-checkbox
                v-for="animal in animals"
                :key="animal._id"
                v-model="form.animals"
                :value="animal._id"
              >
                {{ animal.name }}
              </b-form-checkbox>
            </div>
            <p v-else class="text-muted mb-0">Não existem animais disponíveis.</p>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Descrição" label-for="sponsor-description">
            <b-form-textarea
              id="sponsor-description"
              v-model.trim="form.description"
              rows="4"
              max-rows="8"
              maxlength="1000"
            />
          </b-form-group>
        </b-col>
      </b-row>

      <div class="management-form-footer">
        <b-button :to="{ name: 'listSponsors' }" class="management-btn-light">
          CANCELAR
        </b-button>
        <b-button type="submit" class="management-btn-primary">
          GUARDAR
        </b-button>
      </div>
    </b-form>
  </b-card>
</template>

<script>
export default {
  name: "SponsorForm",
  props: {
    sponsor: {
      type: Object,
      default: () => ({})
    },
    animals: {
      type: Array,
      default: () => []
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: {
        name: "",
        email: "",
        website: "",
        logo: "",
        description: "",
        animals: []
      }
    };
  },
  watch: {
    sponsor: {
      immediate: true,
      deep: true,
      handler(value) {
        const source = value || {};
        this.form = {
          name: source.name || "",
          email: source.email || "",
          website: source.website || "",
          logo: source.logo || "",
          description: source.description || "",
          animals: Array.isArray(source.animals)
            ? source.animals.map(animal =>
                typeof animal === "object" && animal !== null ? animal._id : animal
              )
            : []
        };
      }
    }
  },
  methods: {
    submit() {
      this.$emit("submit", {
        name: this.form.name,
        email: this.form.email,
        website: this.form.website,
        logo: this.form.logo,
        description: this.form.description,
        animals: this.form.animals.slice()
      });
    }
  }
};
</script>

<template>
  <b-card class="management-form-card">
    <b-form @submit.prevent="submit">
      <b-row>
        <b-col md="6">
          <b-form-group label="Nome *" label-for="expert-name">
            <b-form-input
              id="expert-name"
              v-model.trim="form.name"
              required
              maxlength="120"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Email" label-for="expert-email">
            <b-form-input
              id="expert-email"
              v-model.trim="form.email"
              type="email"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Instituição" label-for="expert-institution">
            <b-form-input
              id="expert-institution"
              v-model.trim="form.institution"
              maxlength="160"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Especialidade científica" label-for="expert-specialty">
            <b-form-input
              id="expert-specialty"
              v-model.trim="form.specialty"
              maxlength="160"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Espécie ou família" label-for="expert-species">
            <b-form-input
              id="expert-species"
              v-model.trim="form.speciesOrFamily"
              maxlength="160"
              placeholder="Ex.: Felidae"
            />
          </b-form-group>
        </b-col>
        <b-col md="6">
          <b-form-group label="Endereço da fotografia (URL)" label-for="expert-photo">
            <b-form-input
              id="expert-photo"
              v-model.trim="form.photo"
              type="url"
              placeholder="https://..."
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group
            label="Animais relacionados (opcional)"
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
          <b-form-group label="Biografia" label-for="expert-biography">
            <b-form-textarea
              id="expert-biography"
              v-model.trim="form.biography"
              rows="4"
              max-rows="8"
              maxlength="2000"
            />
          </b-form-group>
        </b-col>
      </b-row>

      <div class="management-form-footer">
        <b-button :to="{ name: 'listExperts' }" class="management-btn-light">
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
  name: "ExpertForm",
  props: {
    expert: {
      type: Object,
      default: () => ({})
    },
    animals: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      form: {
        name: "",
        email: "",
        institution: "",
        specialty: "",
        speciesOrFamily: "",
        photo: "",
        biography: "",
        animals: []
      }
    };
  },
  watch: {
    expert: {
      immediate: true,
      deep: true,
      handler(value) {
        const source = value || {};
        this.form = {
          name: source.name || "",
          email: source.email || "",
          institution: source.institution || "",
          specialty: source.specialty || "",
          speciesOrFamily: source.speciesOrFamily || "",
          photo: source.photo || "",
          biography: source.biography || "",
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
        institution: this.form.institution,
        specialty: this.form.specialty,
        speciesOrFamily: this.form.speciesOrFamily,
        photo: this.form.photo,
        biography: this.form.biography,
        animals: this.form.animals.slice()
      });
    }
  }
};
</script>
import { useState, useEffect, useCallback } from 'react'

const EMPTY_FORM = {
  name: '',
  breed: '',
  age: '',
  color: '',
  weight: '',
  gender: '',
  description: '',
}

export default function CatModal({ show, cat, onClose, onSave, loading }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const isEdit = Boolean(cat)

  useEffect(() => {
    if (show) {
      if (cat) {
        setForm({
          name: cat.name || '',
          breed: cat.breed || '',
          age: cat.age || '',
          color: cat.color || '',
          weight: cat.weight || '',
          gender: cat.gender || '',
          description: cat.description || '',
        })
      } else {
        setForm(EMPTY_FORM)
      }
      setErrors({})
    }
  }, [show, cat])

  const validate = useCallback(() => {
    const e = {}
    if (!form.name.trim()) e.name = 'El nombre es obligatorio.'
    if (!form.breed.trim()) e.breed = 'La raza es obligatoria.'
    if (!form.age || form.age <= 0) e.age = 'La edad debe ser mayor a 0.'
    if (!form.color.trim()) e.color = 'El color es obligatorio.'
    if (!form.weight || form.weight <= 0) e.weight = 'El peso debe ser mayor a 0.'
    if (!form.gender) e.gender = 'El género es obligatorio.'
    return e
  }, [form])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) {
      setErrors(e2)
      return
    }
    onSave({
      name: form.name.trim(),
      breed: form.breed.trim(),
      age: parseInt(form.age, 10),
      color: form.color.trim(),
      weight: parseFloat(form.weight),
      gender: form.gender,
      description: form.description.trim(),
    })
  }

  if (!show) return null

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ zIndex: 1050 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="catModalLabel"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header modal-header-custom">
              <h5 className="modal-title fw-bold" id="catModalLabel">
                {isEdit ? 'Editar Gato' : 'Registrar Gato'}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={loading}
                aria-label="Cerrar"
              />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="modal-body">
                <div className="row g-3">
                  {/* Nombre */}
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="name">
                      Nombre <span className="text-danger">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Ej: Michi"
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  {/* Raza */}
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="breed">
                      Raza <span className="text-danger">*</span>
                    </label>
                    <input
                      id="breed"
                      name="breed"
                      type="text"
                      className={`form-control ${errors.breed ? 'is-invalid' : ''}`}
                      value={form.breed}
                      onChange={handleChange}
                      placeholder="Ej: Siamés"
                    />
                    {errors.breed && (
                      <div className="invalid-feedback">{errors.breed}</div>
                    )}
                  </div>

                  {/* Edad */}
                  <div className="col-md-4">
                    <label className="form-label" htmlFor="age">
                      Edad (meses) <span className="text-danger">*</span>
                    </label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min="1"
                      className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                      value={form.age}
                      onChange={handleChange}
                      placeholder="Ej: 12"
                    />
                    {errors.age && (
                      <div className="invalid-feedback">{errors.age}</div>
                    )}
                  </div>

                  {/* Color */}
                  <div className="col-md-4">
                    <label className="form-label" htmlFor="color">
                      Color <span className="text-danger">*</span>
                    </label>
                    <input
                      id="color"
                      name="color"
                      type="text"
                      className={`form-control ${errors.color ? 'is-invalid' : ''}`}
                      value={form.color}
                      onChange={handleChange}
                      placeholder="Ej: Naranja"
                    />
                    {errors.color && (
                      <div className="invalid-feedback">{errors.color}</div>
                    )}
                  </div>

                  {/* Peso */}
                  <div className="col-md-4">
                    <label className="form-label" htmlFor="weight">
                      Peso (kg) <span className="text-danger">*</span>
                    </label>
                    <input
                      id="weight"
                      name="weight"
                      type="number"
                      min="0.1"
                      step="0.01"
                      className={`form-control ${errors.weight ? 'is-invalid' : ''}`}
                      value={form.weight}
                      onChange={handleChange}
                      placeholder="Ej: 3.5"
                    />
                    {errors.weight && (
                      <div className="invalid-feedback">{errors.weight}</div>
                    )}
                  </div>

                  {/* Género */}
                  <div className="col-md-4">
                    <label className="form-label" htmlFor="gender">
                      Género <span className="text-danger">*</span>
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                      value={form.gender}
                      onChange={handleChange}
                    >
                      <option value="">Seleccionar…</option>
                      <option value="M">Macho</option>
                      <option value="H">Hembra</option>
                    </select>
                    {errors.gender && (
                      <div className="invalid-feedback">{errors.gender}</div>
                    )}
                  </div>

                  {/* Descripción */}
                  <div className="col-12">
                    <label className="form-label" htmlFor="description">
                      Descripción
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      className="form-control"
                      rows="3"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Características adicionales del gato…"
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-add"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      Guardando…
                    </>
                  ) : isEdit ? (
                    'Guardar cambios'
                  ) : (
                    'Registrar'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

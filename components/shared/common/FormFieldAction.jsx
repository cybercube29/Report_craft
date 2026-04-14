const FormFieldAction = ({ handler }) => {
  return (
    <div className="d-flex cursor-pointer align-items-center text-decoration-underline" onClick={handler}>
      <i className="ri-arrow-go-back-line me-2"></i>
      <p className="page-title fs-14 mb-0">Back to form fields</p>
    </div>
  )
}

export default FormFieldAction

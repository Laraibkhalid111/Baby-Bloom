import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { submitRiderSignup } from './api.jsx'

const riderSignupSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().min(1, 'Phone number is required'),
  password: z.string().trim().min(1, 'Password is required')
})

function RiderSignup() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(riderSignupSchema) })

  async function onSubmit(data) {
    try {
      const response = await submitRiderSignup(data)
      alert(response.data.message)
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to create rider account')
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h1 className="h3 text-center text-primary mb-4">Create Rider Account</h1>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label fw-bold">Full name</label>
                  <input id="fullName" className="form-control" {...register('fullName')} />
                  {errors.fullName && <span className="text-danger">{errors.fullName.message}</span>}
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-bold">Email address</label>
                  <input id="email" type="email" className="form-control" {...register('email')} />
                  {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label fw-bold">Phone number</label>
                  <input id="phone" className="form-control" {...register('phone')} />
                  {errors.phone && <span className="text-danger">{errors.phone.message}</span>}
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-bold">Password</label>
                  <input id="password" type="password" className="form-control" {...register('password')} />
                  {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </div>
                <button type="submit" className="btn btn-primary w-100">Create Rider</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RiderSignup

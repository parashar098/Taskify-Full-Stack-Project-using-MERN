import { motion } from "framer-motion";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button, Loading, Textbox, ThemeToggle } from "../components";
import { useRegisterMutation } from "../redux/slices/api/authApiSlice";

const jobRoles = [
  "Product Manager",
  "Developer",
  "Designer",
  "QA Engineer",
  "Marketing",
  "Operations",
];

const SignUp = () => {
  const logoUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRVO-O5epUSvXueGJb8lo2d2rJ5FsznjP2vQ&s";

  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      role: jobRoles[1],
    },
  });

  const [registerUser, { isLoading }] = useRegisterMutation();

  const handleRegister = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        title: data.title,
        role: data.role || jobRoles[1],
      }).unwrap();

      toast.success("Account created! Log in to continue.");
      navigate("/log-in");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  useEffect(() => {
    user && navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#0b1021] via-[#0f172a] to-[#0b1021] flex items-center justify-center px-4 relative overflow-hidden'>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className='absolute inset-0 pointer-events-none'
      >
        <div className='absolute -left-10 top-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full' />
        <div className='absolute right-0 bottom-0 w-80 h-80 bg-blue-400/15 blur-3xl rounded-full' />
      </motion.div>

      <div className='w-full max-w-5xl grid lg:grid-cols-2 gap-10 relative z-10'>
        <div className='text-white space-y-6'>
          <Link to='/' className='inline-flex items-center gap-3 group'>
            <div className='w-14 h-14 rounded-xl overflow-hidden border border-white/20 shadow-lg'>
              <img
                src={logoUrl}
                alt='Taskify logo'
                className='w-full h-full object-cover'
                loading='lazy'
              />
            </div>
            <div className='flex flex-col'>
              <span className='text-4xl font-black leading-tight'>Taskify</span>
              <span className='text-2xl font-medium text-blue-300'>Premium Task Manager</span>
            </div>
          </Link>

          <p className='flex items-center gap-2 text-sm text-blue-200'>
            <span className='px-2 py-1 rounded-full bg-white/10 border border-white/10'>
              Get started in minutes
            </span>
            Invite-only premium access
          </p>
          <h1 className='text-4xl md:text-5xl font-black leading-tight'>
            Create your Taskify account and get shipping today.
          </h1>
          <p className='text-gray-300 max-w-xl'>
            Bring your team, automate task handoffs, and keep every stakeholder
            notified with a single, secure workspace.
          </p>
          <div className='flex gap-3 items-center'>
            <ThemeToggle />
            <div className='text-sm text-gray-300'>
              Glassmorphism auth with persistent theme.
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit(handleRegister)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className='bg-white/10 backdrop-blur-2xl border border-white/15 shadow-2xl rounded-3xl px-10 py-12 flex flex-col gap-6'
        >
          <div className='flex justify-between items-start'>
            <div>
              <p className='text-3xl font-bold text-white'>Create account</p>
              <p className='text-gray-300 text-sm'>
                Join your team and keep tasks on track.
              </p>
            </div>
            <span className='text-xs text-blue-100 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30'>
              Free trial
            </span>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <Textbox
              placeholder='Your full name'
              type='text'
              name='name'
              label='Full Name'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("name", {
                required: "Full name is required!",
                minLength: { value: 3, message: "Name is too short" },
              })}
              error={errors.name ? errors.name.message : ""}
            />
            <Textbox
              placeholder='you@example.com'
              type='email'
              name='email'
              label='Email Address'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("email", {
                required: "Email address is required!",
              })}
              error={errors.email ? errors.email.message : ""}
            />
            <Textbox
              placeholder='e.g. Software Engineer'
              type='text'
              name='title'
              label='Title'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("title", {
                required: "Job title is required!",
              })}
              error={errors.title ? errors.title.message : ""}
            />
            <Textbox
              placeholder='e.g. Developer, Designer'
              type='text'
              name='role'
              label='Role'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("role", {
                required: "Role is required!",
              })}
              error={errors.role ? errors.role.message : ""}
            />
            <Textbox
              placeholder='password'
              type='password'
              name='password'
              label='Password'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("password", {
                required: "Password is required!",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              error={errors.password ? errors.password?.message : ""}
            />
            <Textbox
              placeholder='confirm password'
              type='password'
              name='confirmPassword'
              label='Confirm Password'
              className='w-full rounded-2xl bg-white/10 text-white border-white/20 placeholder:text-gray-300'
              labelClass='text-gray-100'
              register={register("confirmPassword", {
                required: "Please confirm your password!",
                validate: (val) =>
                  val === watch("password") || "Passwords do not match",
              })}
              error={
                errors.confirmPassword ? errors.confirmPassword?.message : ""
              }
            />
          </div>

          <div className='flex flex-col gap-3'>
            {isLoading ? (
              <Loading />
            ) : (
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type='submit'
                  label='Sign up'
                  className='w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl shadow-lg shadow-purple-500/30'
                />
              </motion.div>
            )}
            <p className='text-sm text-gray-200 text-center'>
              Already have an account?{" "}
              <Link
                to='/log-in'
                className='text-blue-200 font-semibold hover:underline'
              >
                Log in
              </Link>
            </p>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default SignUp;

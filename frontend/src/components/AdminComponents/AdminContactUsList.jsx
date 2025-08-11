
import NavBar from '../landingComponents/NavBar'
import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import axios from 'axios';
import { FaUser, FaEnvelope } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";

const schema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email('Invalid email').required(),
  phone: yup.string().required(),
  subject: yup.string().required(),
  message: yup.string().required(),
});

const AdminContactUsList = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.post('http://localhost:9000/api/contact', data);
      if (response.status === 200) {
        Swal.fire("Message Sent", "Thank you for contacting us!", "success");
      }
    } catch (error) {
      Swal.fire("Error", "Failed to send message. Try again later.", "error");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Your Name</label>
                <div className="input-group">
                  <span className="input-group-text"><FaUser /></span>
                  <input type="text" className="form-control" placeholder="Enter your name" {...register('name')} />
                </div>
                {errors.name && <p className="text-danger">{errors.name.message}</p>}
              </div>

              <div className="col-md-6">
                <label className="form-label">Your Email</label>
                <div className="input-group">
                  <span className="input-group-text"><FaEnvelope /></span>
                  <input type="email" className="form-control" placeholder="Enter your email" {...register('email')} />
                </div>
                {errors.email && <p className="text-danger">{errors.email.message}</p>}
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text"><IoMdCall /></span>
                  <input type="text" className="form-control" placeholder="Enter phone number" {...register('phone')} />
                </div>
                {errors.phone && <p className="text-danger">{errors.phone.message}</p>}
              </div>

              <div className="col-md-6">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" placeholder="Subject" {...register('subject')} />
                {errors.subject && <p className="text-danger">{errors.subject.message}</p>}
              </div>

              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" placeholder="Your message" {...register('message')}></textarea>
                {errors.message && <p className="text-danger">{errors.message.message}</p>}
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary px-5">Send Message</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminContactUsList;
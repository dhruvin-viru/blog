import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'

// localStorage.clear()
function Blog() {
  const [data, setdata] = useState({ title: '', desc: '', author: '', category: '' })

  const blogid = useParams().id - 1
  console.log('Blog ID', blogid);

  const getdata = () => {
    const temp = JSON.parse(localStorage.getItem('Blogs')) || []
    const blog = (temp && temp[blogid]) || { title: '', desc: '', author: '', category: '' }
    setdata(blog)
  }

  useEffect(() => {
    const check = JSON.parse(localStorage.getItem('Blogs'))
    if (check == null) {
      localStorage.setItem('Blogs', JSON.stringify([]))
    }
    getdata()
  }, [])


  const init = {
    title: data.title,
    desc: data.desc,
    author: data.author
  }


  const validate = Yup.object({
    title: Yup.string().required(),
    desc: Yup.string().required(),
    author: Yup.string().required()
  })

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues: init,
    validationSchema: validate,
    enableReinitialize: true,
    onSubmit: (values) => {
      editdata(values)
    }
  })

  const editdata = (data) => {
    const val1 = data.title
    const val2 = data.desc
    const val3 = data.author
    const temp = JSON.parse(localStorage.getItem('Blogs'))
    const updated = temp.map((item, index) => {
      if (index === blogid) {
        return { ...item, title: val1, desc: val2, author: val3 }
      }
      return item
    })
    localStorage.setItem('Blogs', JSON.stringify(updated))
  }

  const handleDelete = () => {
    const temp = JSON.parse(localStorage.getItem('Blogs'))
    const updated = temp.filter((item, index) => index !== blogid)
    localStorage.setItem('Blogs', JSON.stringify(updated))
    window.location.href = '/'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No Date';
    const [year, month, day] = dateString.split('-');
    return `${day}-${month}-${year}`;
  }

  return (
    <div>
      <div>
        <h1>Blogs</h1>
      </div>
      <div>
        <form onSubmit={handleSubmit}>
          <article className="blog-card">
            <div className="blog-card__content">
              <div className="blog-card__badge-container">
                <span className="blog-card__badge">{formatDate(data?.date)}</span>&nbsp;&nbsp;&nbsp;&nbsp;
                <span className="blog-card__badge">{data?.category}</span>
              </div>
              <div className="blog-card__body">
                <h3 className="blog-card__title">
                  <input
                    type="text"
                    name="title"
                    value={values.title}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                </h3>
                <textarea
                  type='text'
                  className="blog-card__excerpt"
                  value={values.desc}
                  name='desc'
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
              </div>
              <footer className="blog-card__footer">
                <div className="blog-card__author">
                  <input
                    className="blog-card__author-name"
                    value={values.author}
                    name='author'
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                  <button type='submit' onClick={handleSubmit}>Edit</button>
                  <button type='submit' onClick={handleDelete}>Remove</button>
                </div>
              </footer>
            </div>
          </article>
        </form>
      </div>
    </div>
  )
}

export default Blog
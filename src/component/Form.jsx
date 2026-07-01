import React, { useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'

function Form() {
    // localStorage.clear()
    useEffect(()=>{
        const check = localStorage.getItem('Blogs')
        if(check == null){
            localStorage.setItem('Blogs',JSON.stringify([]))
        }

    },[])
    const init = {
        title: '',
        desc: '',
        date: '',
        author: '',
        category: ''
    }

    const validate = Yup.object({
        title: Yup.string().min(2).required(),
        desc: Yup.string().min(5).required(),
        date: Yup.string().required(),
        author: Yup.string(),
        category: Yup.string().required()
    })

    const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues: init,
        validationSchema: validate,
        onSubmit: (values) => {
            addblog(values)
        }
    })
    
    const addblog = (formdata) => {
        const val1 = formdata.title
        const val2 = formdata.desc
        const val3 = formdata.date
        const val4 = formdata.author || ''
        const val5 = formdata.category
        console.log(formdata);
        
        const temp = JSON.parse(localStorage.getItem('Blogs'))
        const updated = [...temp,{id:(temp.length +1),title:val1,desc:val2,date:val3,author:val4,category:val5}];
        console.log(updated);
        localStorage.setItem('Blogs',JSON.stringify(updated))
    }

    return (
        <div className="form-page">
            <div className="page-heading">
                <h1>Add Blog</h1>
            </div>

            <div className="form-card">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            className="form-control"
                            id="title"
                            type="text"
                            name="title"
                            value={values.title}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter blog title"
                        />
                        {(errors.title && touched.title) && <p className="form-error">{errors.title}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="desc">Description</label>
                        <textarea
                            className="form-control form-textarea"
                            id="desc"
                            name="desc"
                            value={values.desc}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            rows={5}
                            placeholder="Write a short description..."
                        />
                        {(errors.desc && touched.desc) && <p className="form-error">{errors.desc}</p>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="date">Date</label>
                            <input
                                className="form-control"
                                id="date"
                                type="date"
                                name="date"
                                value={values.date}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            {(errors.date && touched.date) && <p className="form-error">{errors.date}</p>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="author">Author</label>
                            <input
                                className="form-control"
                                id="author"
                                type="text"
                                name="author"
                                value={values.author}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Author name"
                            />
                            {(errors.author && touched.author) && <p className="form-error">{errors.author}</p>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            className="form-control form-select"
                            id="category"
                            name="category"
                            value={values.category}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        >
                            <option value="">Select category</option>
                            <option value="Technology">Technology</option>
                            <option value="Lifestyle">Lifestyle</option>
                            <option value="Education">Education</option>
                        </select>
                        {(errors.category && touched.category) && <p className="form-error">{errors.category}</p>}
                    </div>

                    <div className="button-row">
                        <button className="submit-btn" type="submit">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Form
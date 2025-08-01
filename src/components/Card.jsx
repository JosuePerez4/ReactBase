import style from "./Card.module.css"
export const Card = ({name, role, image}) => {  
  return (
  <div className={style.container}>
    <img src={image} alt="photo" className={style.photo}/>
    <h2 className={style.name}>{name}</h2>
    <strong className={style.role}>{role}</strong>
    <p className={style.description}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates doloremque perspiciatis iste totam iure sed, sapiente eveniet quas necessitatibus officiis aut esse cupiditate repellendus modi, unde expedita veritatis, aliquam repudiandae?</p>
  </div>
);
};
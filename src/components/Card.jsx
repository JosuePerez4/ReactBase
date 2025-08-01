import style from "./Card.module.css"
export const Card = ({name, role, image, description}) => {  
  return (
  <div className={style.container}>
    <img src={image} alt="photo" className={style.photo}/>
    <h2 className={style.name}>{name}</h2>
    <strong className={style.role}>{role}</strong>
    <p>{description}</p>
  </div>
);
};
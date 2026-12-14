//& ================================================
//~path Importing styles
import "./css/socialsCard.css";

//& ================================================

export default function SocialsCard(props) {
  function clicked(link) {
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="socialsCard" onClick={() => clicked(props.link)}>
      <div className="socialsInfoCard">
        <h3>{props.name}</h3>
      </div>
    </div>
  );
}
//~path Importing styles
import "../css/layout.css";
//& ================================================
//~path Importing modules
import LoadingScreen from "../components/loadingScreen.jsx";
import SocialsCard from "../components/socialsCard.jsx";

//& ================================================

export function Socials() {
  return (
    <main>
      <LoadingScreen />

      <div className="mainPersonsSection">
        <div className="socialsCardParent">

          <SocialsCard name="Instagram" link='https://www.instagram.com/shortboiaidz/'/>
          <SocialsCard name="Discord" link='https://discord.com/users/1333510839197503560'/>
          <SocialsCard name="NoodleBox" link='https://noodlebox.cc'/>
          <SocialsCard name="Tumblr" link='https://www.tumblr.com/blog/shortboiaidz'/>
          <SocialsCard name="YouTube" link='https://www.youtube.com/@_shortboiaidz'/>
          <SocialsCard name="Spotify" link='https://open.spotify.com/user/314giqj7fhx5lmw4vne442idglne?si=4c9d2b176d2c4c95'/>
          <SocialsCard name="Tiktok" link='https://www.tiktok.com/@shortboiaidz'/>
          <SocialsCard name="GitHub" link='https://www.github.com/shortboiaidz'/>
          <SocialsCard name="Pinterst" link='https://www.pinterest.com/shortboiaidz'/>
          <SocialsCard name="Email" link='mailto:shortboiaidz@noodlebox.cc'/>
          <SocialsCard name="Steam" link='https://steamcommunity.com/id/shortboiaidz'/>
          <SocialsCard name="Reddit" link='https://www.reddit.com/user/Aggravating-Draw-463/'/>

        </div>
      </div>

    </main>
  );
}
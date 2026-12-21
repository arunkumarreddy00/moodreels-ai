import { byId } from "../lib/feed.js";

export default function RoastStack() {
  return <div className="roast-stack" aria-hidden="true">
    {["FKRV29vXkTU", "k4nI0D493qs", "m2C-yUOk3nk"].map(id =>
      <div key={id}>
        <span>{byId.get(id).creator}</span>
        <img alt="" src={"https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"}
          onError={event => { event.currentTarget.hidden = true; }} />
      </div>)}
  </div>;
}

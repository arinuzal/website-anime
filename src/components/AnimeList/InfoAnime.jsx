const InfoAnime = ({ dataAnime }) => {
  const infoAnime = dataAnime;
  const producersString = infoAnime.producers
    .map((producersAnime) => producersAnime.name)
    .join(", ");
  const studiosString = infoAnime.studios
    .map((studiosAnime) => studiosAnime.name)
    .join(", ");
  const genresString = infoAnime.genres
    .map((genresAnime) => genresAnime.name)
    .join(", ");

  return (
    <div className="animeInfo">
      <div className="infoItem">
        <span className="label">Title</span>
        <span className="value">:{infoAnime.title_english}</span>
      </div>
      <div className="infoItem">
        <span className="label">Japanese</span>
        <span className="value">:{infoAnime.title_japanese}</span>
      </div>
      <div className="infoItem">
        <span className="label">Type</span>
        <span className="value">:{infoAnime.type}</span>
      </div>
      <div className="infoItem">
        <span className="label">Source</span>
        <span className="value">:{infoAnime.source}</span>
      </div>
      <div className="infoItem">
        <span className="label">Producers</span>
        <span className="value">:{producersString}</span>
      </div>
      <div className="infoItem">
        <span className="label">Status</span>
        <span className="value">:{infoAnime.status}</span>
      </div>
      <div className="infoItem">
        <span className="label">Aired</span>
        <span className="value">:{infoAnime.aired.string}</span>
      </div>
      <div className="infoItem">
        <span className="label">Season</span>
        <span className="value">:{infoAnime.season}</span>
      </div>
      <div className="infoItem">
        <span className="label">Studio</span>
        <span className="value">:{studiosString}</span>
      </div>
      <div className="infoItem">
        <span className="label">Genre</span>
        <span className="value">:{genresString}</span>
      </div>
    </div>
  );
};
export default InfoAnime;

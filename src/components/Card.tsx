import styles from "./Card.module.css";

const stockImage =
  "https://images.pexels.com/photos/371633/pexels-photo-371633.jpeg?cs=srgb&dl=clouds-country-daylight-371633.jpg&fm=jpg";

interface CardProps {
  image: string;
  title: string;
  channelName: string;
  channelImage: string;
  views: string;
  timeAgo: string;
}

const Card = ({
  image,
  title,
  channelName,
  channelImage,
  views,
  timeAgo,
}: CardProps) => {
  return (
    <>
      <div className={styles.container}>
        {/* Image Main */}
        <div>
          <img
            src={image || stockImage}
            alt="image"
            style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          />
        </div>

        {/* Meta Data */}
        <div style={{ display: "flex" }}>
          <div>
            <img
              src={channelImage || stockImage}
              alt="image"
              style={{ width: "40px", height: "40px", borderRadius: "50%" }}
            />
          </div>
          <div style={{ padding: "6px", flexGrow: 1 }}>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                wordWrap: "break-word",
                width: "200px",
                color: "white",
              }}
            >
              {title || "Default Title"}
            </div>
            <div style={{ fontSize: "14px", color: "#AAAAAA" }}>
              {channelName || "default name"}
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "#AAAAAA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div>{views}</div>

              <div
                style={{
                  padding: "5px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#AAAAAA",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                  }}
                />
              </div>

              <div>{timeAgo}</div>
            </div>
          </div>
          <div>
            <div style={{ padding: "6px" }}>
              <div
                style={{
                  backgroundColor: "#AAAAAA",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  margin: "3px",
                }}
              />
              <div
                style={{
                  backgroundColor: "#AAAAAA",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  margin: "3px",
                }}
              />
              <div
                style={{
                  backgroundColor: "#AAAAAA",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  margin: "3px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;

import Card from "./components/Card";
import Upper from "./components/upper";

const dummyData = [
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage: "https://example.com/channel-image.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage: "https://example.com/channel-image.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage: "https://example.com/channel-image.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage: "https://example.com/channel-image.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
  {
    image:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelImage:
      "https://pict.sindonews.net/dyn/850/pena/news/2023/09/26/207/1211077/chatgpt-mampu-menjawab-pertanyaan-dengan-lima-suara-berbeda-nsr.jpg",
    channelName: "Sample Channel",
    views: "1M views",
    timeAgo: "1 day ago",
    title: "Sample Card",
  },
];

const App = () => {
  return (
    <div>
      <Upper />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "36px" }}>
        {dummyData.map((item, index) => (
          <Card
            key={index}
            image={item.image}
            title={item.title}
            channelImage={item.channelImage}
            channelName={item.channelName}
            views={item.views}
            timeAgo={item.timeAgo}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

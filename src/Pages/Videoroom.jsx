import React from 'react'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt'
import { useParams } from 'react-router-dom'

const Videoroom = () => {

  let { roomId } = useParams();

  const myMeeting = async (element) => {

    const appID = 1087210538;
    const serverSecret = "f0b86d34825ff50a202e90dc472ab948";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomId,
      Date.now().toString(),
      "Akash"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: "Copy Link",
          url: `http://localhost:5173/room/${roomId}`
        }
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall
      }
    });
  };

  return (
    <div>
      <div ref={myMeeting}></div>
    </div>
  )
}

export default Videoroom
import {PropsWithChildren, useState} from 'react';

import {useSendbirdStateContext} from '@sendbird/uikit-react';
import {GroupChannel} from '@sendbird/uikit-react/GroupChannel';
import SendbirdProvider from '@sendbird/uikit-react/SendbirdProvider';
import '@sendbird/uikit-react/dist/index.css';
import './App.css';

const orderDetails = {
  orderNumber: 'Order #12345',
  items: ['Pizza', 'Coke'],
  status: 'In transit',
  deliveryPersonId: 'YOUR_DELIVERY_PERSON_ID', // TODO Replace 'YOUR_DELIVERY_PERSON_ID' with the actual delivery person's user ID
};

const App = () => {
  const [userId, setUserId] = useState('');
  const [accessToken, setAccessToken] = useState(''); // Kept only in memory. Don't save it in code or browser storage
  const [loginError, setLoginError] = useState('');
  const [showLogin, setShowLogin] = useState(true);
  const [showChat, setShowChat] = useState(false); // State to toggle the visibility of the chat
  const [channelUrl, setChannelUrl] = useState(''); // State to store the channel URL

  const handleLogin = (e: any) => {
    e.preventDefault();
    if (!userId.trim() || !accessToken.trim()) return;
    setLoginError('');
    setShowLogin(false);
  };

  // Returns to the login form when UIKit can't connect, for example because the access token is wrong.
  const handleConnectionFailed = (error?: { message?: string }) => {
    setLoginError(error?.message || 'Failed to log in.');
    setAccessToken('');
    setShowLogin(true);
  };

  const handleCreateChannel = (url: string) => {
    setChannelUrl(url);
    setShowChat(true);
  };

  const renderLoginForm = () => {
    return (
      <form className={'login-form'} onSubmit={handleLogin}>
        <input type="text" placeholder="Enter your user ID" value={userId} onChange={(e) => setUserId(e.target.value)} required/>
        <input type="password" placeholder="Enter your access token" aria-label="Access token" autoComplete="off" value={accessToken}
               onChange={(e) => setAccessToken(e.target.value)} required/>
        <button type="submit">Login</button>
        {loginError && <p role="alert" className={'login-error'}>{loginError}</p>}
      </form>
    );
  };

  const renderApp = () => {
    const APP_ID = 'YOUR_APP_ID'; // TODO Replace 'YOUR_APP_ID' with the actual Sendbird application ID
    return (
      <div className="app-container">
        <SendbirdProvider
          appId={APP_ID}
          userId={userId.trim()}
          accessToken={accessToken.trim()}
          eventHandlers={{connection: {onFailed: handleConnectionFailed}}}
        >
          <OrderStatus orderDetails={orderDetails}>
            {showChat ? (
              <button onClick={() => setShowChat(false)}>{'Close'}</button>
            ) : (
              <ChatButton userId={userId.trim()} deliveryPersonId={orderDetails.deliveryPersonId}
                          onCreateChannel={handleCreateChannel}/>
            )}
          </OrderStatus>
          {showChat && <GroupChannel channelUrl={channelUrl}/>}
        </SendbirdProvider>
      </div>
    );
  };

  return <div className="App">{showLogin ? renderLoginForm() : renderApp()}</div>;
};

const useCreateChannel = (userId: string, deliveryPersonId: string, onCreateChannel: (url: string) => void) => {
  // To use the context, the component should be wrapped in the SendbirdProvider.
  const {stores} = useSendbirdStateContext(); // Access the Sendbird state context
  const sdk = stores.sdkStore.sdk; // Get the Sendbird SDK instance

  return async () => {
    // Ensure that SDK is initialized
    if (!sdk || !sdk.groupChannel) {
      console.log('SDK not initialized');
      return;
    }

    // Use the SDK to create a new group channel
    const params = {
      invitedUserIds: [userId, deliveryPersonId],
      isDistinct: true, // Reuse the channel if it already exists
    };

    // In production, you should handle the error using try-catch
    const channel = await sdk.groupChannel.createChannel(params);
    onCreateChannel(channel.url);
  };
};

type ChatButtonProps = { userId: string; deliveryPersonId: string; onCreateChannel: (url: string) => void };
const ChatButton = ({userId, deliveryPersonId, onCreateChannel}: ChatButtonProps) => {
  const onStartChat = useCreateChannel(userId, deliveryPersonId, onCreateChannel);
  return <button onClick={onStartChat}>{'Chat with Delivery Person'}</button>;
};

type OrderStatusProps = { orderDetails: typeof orderDetails };
const OrderStatus = ({orderDetails, children}: PropsWithChildren<OrderStatusProps>) => {
  return (
    <div className="order-container">
      <div className="order-body">
        <div className="order-number">{orderDetails.orderNumber}</div>
        <div className="order-details">
          <p>Details:</p>
          <ul>
            {orderDetails.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="order-status">Status: {orderDetails.status}</div>
        {children}
      </div>
    </div>
  );
};

export default App;
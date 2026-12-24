import { App as SendbirdApp } from '@sendbird/uikit-react';
import '@sendbird/uikit-react/dist/index.css';
import useSampleLogin, { userListQuery } from './useSampleLogin';

function App() {
  const { user, eventHandlers, loginForm } = useSampleLogin();

  const colorSet = {
    '--sendbird-light-primary-500': '#066858',
    '--sendbird-light-primary-400': '#027d69',
    '--sendbird-light-primary-300': '#259c72',
    '--sendbird-light-primary-200': '#69c085',
    '--sendbird-light-primary-100': '#a8e2ab',
  }

  if (!user) return loginForm;

  return (
    // The chat interface can expand up to the dimensions of your parent component.
    // To achieve a full-screen mode, apply the following CSS rules to the parent element.
    <div style={{ width:'100vw', height:'100vh' }}>
      <SendbirdApp
        // You can find your Sendbird application ID on the Sendbird dashboard.
        appId={'YOUR_APP_ID'} //TODO : Replace with your own Sendbird application ID
        // The user ID and access token come from the login form.
        userId={user.userId}
        accessToken={user.accessToken}
        nickname={user.nickname}
        userListQuery={userListQuery}
        eventHandlers={eventHandlers}
        colorSet={colorSet}
      />
    </div>
  )
}

export default App;
import { createSignal, onMount, For } from 'solid-js';
import { styled, css } from '@pigment-css/react';
import './App.css';

interface ChannelSpeed {
  channel: string;
  speed: number;
}

interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
    };
    error: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontSize: {
      small: string;
      body: string;
      subtitle: string;
      title: string;
    };
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
}

const Container = styled.div`
  width: 350px;
  padding: ${({ theme }: { theme: Theme }) => theme.spacing.md};
  background: ${({ theme }: { theme: Theme }) => theme.colors.background};
`;

const Title = styled.h2`
  margin: 0 0 ${({ theme }: { theme: Theme }) => theme.spacing.md} 0;
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.title};
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.primary};
`;

const Section = styled.div`
  margin-bottom: ${({ theme }: { theme: Theme }) => theme.spacing.md};
`;

const SectionTitle = styled.h3`
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.subtitle};
  margin: 0 0 ${({ theme }: { theme: Theme }) => theme.spacing.sm} 0;
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.primary};
`;

const InputRow = styled.div`
  display: flex;
  gap: ${({ theme }: { theme: Theme }) => theme.spacing.sm};
`;

const TextInput = styled.input`
  flex: 1;
  padding: ${({ theme }: { theme: Theme }) => theme.spacing.xs} ${({ theme }: { theme: Theme }) => theme.spacing.sm};
  border: 1px solid #ddd;
  border-radius: ${({ theme }: { theme: Theme }) => theme.borderRadius.small};
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
`;

const NumberInput = styled.input`
  width: 60px;
  padding: ${({ theme }: { theme: Theme }) => theme.spacing.xs} ${({ theme }: { theme: Theme }) => theme.spacing.sm};
  border: 1px solid #ddd;
  border-radius: ${({ theme }: { theme: Theme }) => theme.borderRadius.small};
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
`;

const Button = styled.button`
  padding: ${({ theme }: { theme: Theme }) => theme.spacing.xs} 12px;
  background: ${({ theme }: { theme: Theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${({ theme }: { theme: Theme }) => theme.borderRadius.small};
  cursor: pointer;
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};

  &:hover {
    opacity: 0.9;
  }
`;

const RemoveButton = styled.button`
  padding: 2px ${({ theme }: { theme: Theme }) => theme.spacing.sm};
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
  background: ${({ theme }: { theme: Theme }) => theme.colors.error};
  color: white;
  border: none;
  border-radius: ${({ theme }: { theme: Theme }) => theme.borderRadius.small};
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const EmptyText = styled.p`
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.secondary};
`;

const SpeedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }: { theme: Theme }) => theme.spacing.sm};
`;

const SpeedItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }: { theme: Theme }) => theme.spacing.sm};
  padding: ${({ theme }: { theme: Theme }) => theme.spacing.sm};
  background: ${({ theme }: { theme: Theme }) => theme.colors.surface};
  border-radius: ${({ theme }: { theme: Theme }) => theme.borderRadius.medium};
`;

const ChannelName = styled.span`
  flex: 1;
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.primary};
`;

const SpeedLabel = styled.span`
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.primary};
`;

const Footer = styled.div`
  margin-top: ${({ theme }: { theme: Theme }) => theme.spacing.md};
  padding-top: ${({ theme }: { theme: Theme }) => theme.spacing.md};
  border-top: 1px solid #ddd;
`;

const FooterText = styled.p`
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.small};
  color: ${({ theme }: { theme: Theme }) => theme.colors.text.secondary};
  margin: 0;
`;

const SmallNumberInput = styled(NumberInput)`
  padding: 2px ${({ theme }: { theme: Theme }) => theme.spacing.xs};
  font-size: ${({ theme }: { theme: Theme }) => theme.typography.fontSize.body};
`;

function App() {
  const [channelSpeeds, setChannelSpeeds] = createSignal<ChannelSpeed[]>([]);
  const [newChannel, setNewChannel] = createSignal('');
  const [newSpeed, setNewSpeed] = createSignal(1.0);
  const [currentTab, setCurrentTab] = createSignal<any>(null);

  onMount(async () => {
    const storage = await browser.storage.local.get(['channelSpeeds']);
    const speeds = storage.channelSpeeds || {};
    const speedArray = Object.entries(speeds).map(([channel, speed]) => ({
      channel,
      speed: speed as number
    }));
    setChannelSpeeds(speedArray);

    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    if (tabs[0]?.url?.includes('youtube.com')) {
      setCurrentTab(tabs[0]);
    }
  });

  const addChannelSpeed = async () => {
    if (!newChannel()) return;

    const storage = await browser.storage.local.get(['channelSpeeds']);
    const speeds = storage.channelSpeeds || {};
    speeds[newChannel()] = newSpeed();
    await browser.storage.local.set({ channelSpeeds: speeds });

    setChannelSpeeds([...channelSpeeds(), { channel: newChannel(), speed: newSpeed() }]);
    setNewChannel('');
    setNewSpeed(1.0);

    if (currentTab()) {
      browser.tabs.reload(currentTab()!.id!);
    }
  };

  const removeChannelSpeed = async (channel: string) => {
    const storage = await browser.storage.local.get(['channelSpeeds']);
    const speeds = storage.channelSpeeds || {};
    delete speeds[channel];
    await browser.storage.local.set({ channelSpeeds: speeds });

    setChannelSpeeds(channelSpeeds().filter(cs => cs.channel !== channel));

    if (currentTab()) {
      browser.tabs.reload(currentTab()!.id!);
    }
  };

  const updateChannelSpeed = async (channel: string, speed: number) => {
    const storage = await browser.storage.local.get(['channelSpeeds']);
    const speeds = storage.channelSpeeds || {};
    speeds[channel] = speed;
    await browser.storage.local.set({ channelSpeeds: speeds });

    setChannelSpeeds(channelSpeeds().map(cs =>
      cs.channel === channel ? { ...cs, speed } : cs
    ));

    if (currentTab()) {
      browser.tabs.reload(currentTab()!.id!);
    }
  };

  return (
    <Container>
      <Title>Watch Better</Title>

      <Section>
        <SectionTitle>Add Channel Speed</SectionTitle>
        <InputRow>
          <TextInput
            type="text"
            placeholder="Channel ID (@channel)"
            value={newChannel()}
            onInput={(e: Event) => setNewChannel((e.currentTarget as HTMLInputElement).value)}
          />
          <NumberInput
            type="number"
            value={newSpeed()}
            onInput={(e: Event) => setNewSpeed(parseFloat((e.currentTarget as HTMLInputElement).value))}
            min="0.25"
            max="2"
            step="0.25"
          />
          <Button onClick={addChannelSpeed}>
            Add
          </Button>
        </InputRow>
      </Section>

      <div>
        <SectionTitle>Channel Speeds</SectionTitle>
        {channelSpeeds().length === 0 ? (
          <EmptyText>No channel speeds set</EmptyText>
        ) : (
          <SpeedList>
            <For each={channelSpeeds()}>
              {(item) => (
                <SpeedItem>
                  <ChannelName>{item.channel}</ChannelName>
                  <SmallNumberInput
                    type="number"
                    value={item.speed}
                    onInput={(e: Event) => updateChannelSpeed(item.channel, parseFloat((e.currentTarget as HTMLInputElement).value))}
                    min="0.25"
                    max="2"
                    step="0.25"
                  />
                  <SpeedLabel>x</SpeedLabel>
                  <RemoveButton onClick={() => removeChannelSpeed(item.channel)}>
                    Remove
                  </RemoveButton>
                </SpeedItem>
              )}
            </For>
          </SpeedList>
        )}
      </div>

      <Footer>
        <FooterText>
          Music content always plays at 1.0x speed
        </FooterText>
      </Footer>
    </Container>
  );
}

export default App;
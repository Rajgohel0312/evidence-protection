import web3 from './web3';
import EvidenceChain from '../../../build/contracts/EvidenceChain.json';

const getContract = async () => {
  const networkId = await web3.eth.net.getId();
  const deployedNetwork = EvidenceChain.networks[networkId];
  return new web3.eth.Contract(
    EvidenceChain.abi,
    deployedNetwork && deployedNetwork.address
  );
};

export default getContract;

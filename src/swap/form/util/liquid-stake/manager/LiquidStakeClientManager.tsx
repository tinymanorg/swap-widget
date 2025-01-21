import {TinymanTAlgoClient} from "@tinymanorg/tinyman-js-sdk";

import {PREFERRED_NETWORK} from "../../../../../core/constants";
import {algod} from "../../../../../core/integrations/algosdk/AlgodManager";

const tAlgoClient = new TinymanTAlgoClient(algod.client, PREFERRED_NETWORK);

export default tAlgoClient;
